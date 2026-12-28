// Package assistant is the customer assistant built in posts 9 to 11 of the series.
// It is a teaching example: it only reads, and its tests run against a fake server.
package assistant

import (
	"context"
	"errors"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
)

const model = "claude-opus-5-6"

// maxTokens limits one answer. The model's thinking counts too, so it is far above the length we expect.
const maxTokens = 4000

const role = "You are the customer assistant of a stock brokerage. " +
	"Answer in at most three short sentences."

var errNoAnswer = errors.New("no usable answer")

// Reply sends the whole conversation, because the API does not remember earlier requests.
func Reply(ctx context.Context, c *anthropic.Client, history []anthropic.MessageParam) (string, error) {
	msg, err := c.Messages.New(ctx, anthropic.MessageNewParams{
		Model:     model,
		MaxTokens: maxTokens,
		System:    []anthropic.TextBlockParam{{Text: role}},
		Messages:  history,
	})
	if err != nil {
		return "", err
	}
	if msg.StopReason != anthropic.StopReasonEndTurn {
		return "", fmt.Errorf("%w: stopped with %s", errNoAnswer, msg.StopReason)
	}
	return textOf(msg), nil
}

func textOf(msg *anthropic.Message) string {
	text := ""
	for _, block := range msg.Content {
		if t, ok := block.AsAny().(anthropic.TextBlock); ok {
			text += t.Text
		}
	}
	return text
}
