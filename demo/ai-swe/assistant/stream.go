package assistant

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
)

// Stream calls show with each piece of text as it arrives. An error means that the shown text is incomplete.
func Stream(ctx context.Context, c *anthropic.Client, history []anthropic.MessageParam, show func(string)) error {
	stream := c.Messages.NewStreaming(ctx, anthropic.MessageNewParams{
		Model:     model,
		MaxTokens: maxTokens,
		System:    []anthropic.TextBlockParam{{Text: role}},
		Messages:  history,
	})
	defer stream.Close()
	var stop anthropic.StopReason
	for stream.Next() {
		switch event := stream.Current().AsAny().(type) {
		case anthropic.ContentBlockDeltaEvent:
			if delta, ok := event.Delta.AsAny().(anthropic.TextDelta); ok {
				show(delta.Text)
			}
		case anthropic.MessageDeltaEvent:
			stop = event.Delta.StopReason
		}
	}
	if err := stream.Err(); err != nil {
		return err
	}
	if stop != anthropic.StopReasonEndTurn {
		return fmt.Errorf("%w: stopped with %q", errNoAnswer, stop)
	}
	return nil
}
