package assistant

import (
	"context"
	"encoding/json"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
)

// Topic is what a customer message is about.
type Topic struct {
	Kind    string `json:"kind"` // order, cash, account or other
	OrderID string `json:"order_id"`
}

var topicSchema = map[string]any{
	"type": "object",
	"properties": map[string]any{
		"kind":     map[string]any{"type": "string", "enum": []string{"order", "cash", "account", "other"}},
		"order_id": map[string]any{"type": "string", "description": "Empty if the customer names no order."},
	},
	"required":             []string{"kind", "order_id"},
	"additionalProperties": false,
}

// Classify returns the topic as data that code can use, not as a sentence.
func Classify(ctx context.Context, c *anthropic.Client, question string) (Topic, error) {
	msg, err := c.Messages.New(ctx, anthropic.MessageNewParams{
		Model:     model,
		MaxTokens: maxTokens,
		Messages:  []anthropic.MessageParam{anthropic.NewUserMessage(anthropic.NewTextBlock("Classify this customer message:\n" + question))},
		OutputConfig: anthropic.OutputConfigParam{
			Format: anthropic.JSONOutputFormatParam{Schema: topicSchema},
		},
	})
	if err != nil {
		return Topic{}, err
	}
	if msg.StopReason != anthropic.StopReasonEndTurn {
		return Topic{}, fmt.Errorf("%w: stopped with %s", errNoAnswer, msg.StopReason)
	}
	var topic Topic
	if err := json.Unmarshal([]byte(textOf(msg)), &topic); err != nil {
		return Topic{}, fmt.Errorf("%w: %v", errNoAnswer, err)
	}
	return topic, nil
}
