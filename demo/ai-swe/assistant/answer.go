package assistant

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"strings"

	"github.com/anthropics/anthropic-sdk-go/v2"
)

const maxSteps = 5

const rules = role + `
Answer questions about rules only from the passages in the question.
If they do not contain the answer, say so and refer to support.
Use order_status for questions about an order. Never recommend buying or selling.`

// Passage is a piece of the help centre that the search found.
type Passage struct{ ID, Text string }

// ErrNoSuchOrder means that this customer has no such order.
var ErrNoSuchOrder = errors.New("no such order for this customer")

var errBadCall = errors.New("bad tool call")

// Orders looks up orders and returns ErrNoSuchOrder for an unknown one. The customer comes from the login, never from the model.
type Orders interface {
	Status(ctx context.Context, customerID, orderID string) (string, error)
}

var orderStatus = anthropic.ToolParam{
	Name:        "order_status",
	Description: anthropic.String("Returns the current status of one order of the logged-in customer. Use it when the customer asks whether an order was matched, cancelled or rejected."),
	InputSchema: anthropic.ToolInputSchemaParam{
		Properties: map[string]any{"order_id": map[string]any{"type": "string", "description": "The number of the order, for example 7."}},
		Required:   []string{"order_id"},
	},
}

// Answer answers one question with the passages found for it and, if the model asks, with order data.
func Answer(ctx context.Context, c *anthropic.Client, orders Orders, customerID, question string, found []Passage) (string, error) {
	messages := []anthropic.MessageParam{anthropic.NewUserMessage(anthropic.NewTextBlock(withPassages(question, found)))}
	for range maxSteps {
		msg, err := c.Messages.New(ctx, anthropic.MessageNewParams{
			Model:     model,
			MaxTokens: maxTokens,
			System:    []anthropic.TextBlockParam{{Text: rules}},
			Tools:     []anthropic.ToolUnionParam{{OfTool: &orderStatus}},
			Messages:  messages,
		})
		if err != nil {
			return "", err
		}
		switch msg.StopReason {
		case anthropic.StopReasonEndTurn:
			return textOf(msg), nil
		case anthropic.StopReasonToolUse:
			results, err := runTools(ctx, orders, customerID, msg)
			if err != nil {
				return "", err
			}
			messages = append(messages, msg.ToParam(), anthropic.NewUserMessage(results...))
		default:
			return "", fmt.Errorf("%w: stopped with %s", errNoAnswer, msg.StopReason)
		}
	}
	return "", fmt.Errorf("%w: more than %d steps", errNoAnswer, maxSteps)
}

func withPassages(question string, found []Passage) string {
	var b strings.Builder
	for _, p := range found {
		fmt.Fprintf(&b, "<passage id=%q>%s</passage>\n", p.ID, p.Text)
	}
	return b.String() + question
}

// runTools tells the model about its own mistakes and unknown orders. Any other error, such as a database that is down, goes to the caller.
func runTools(ctx context.Context, orders Orders, customerID string, msg *anthropic.Message) ([]anthropic.ContentBlockParamUnion, error) {
	var results []anthropic.ContentBlockParamUnion
	for _, block := range msg.Content {
		call, ok := block.AsAny().(anthropic.ToolUseBlock)
		if !ok {
			continue
		}
		text, err := runTool(ctx, orders, customerID, call)
		if errors.Is(err, ErrNoSuchOrder) || errors.Is(err, errBadCall) {
			text = err.Error()
		} else if err != nil {
			return nil, fmt.Errorf("%s: %w", call.Name, err)
		}
		results = append(results, anthropic.NewToolResultBlock(call.ID, text, err != nil))
	}
	return results, nil
}

func runTool(ctx context.Context, orders Orders, customerID string, call anthropic.ToolUseBlock) (string, error) {
	if call.Name != orderStatus.Name {
		return "", fmt.Errorf("%w: unknown tool %q", errBadCall, call.Name)
	}
	var in struct {
		OrderID string `json:"order_id"`
	}
	if err := json.Unmarshal([]byte(call.JSON.Input.Raw()), &in); err != nil || in.OrderID == "" {
		return "", fmt.Errorf("%w: order_id is missing", errBadCall)
	}
	return orders.Status(ctx, customerID, in.OrderID)
}
