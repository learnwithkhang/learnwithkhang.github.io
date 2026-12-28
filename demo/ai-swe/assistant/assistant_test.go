package assistant

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

// fake answers each request with the next reply and records what was sent.
func fake(t *testing.T, replies ...func(http.ResponseWriter)) (*anthropic.Client, *[]string) {
	t.Helper()
	var sent []string
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		body, _ := io.ReadAll(r.Body)
		sent = append(sent, string(body))
		if len(sent) > len(replies) {
			t.Errorf("unexpected request %d", len(sent))
			w.WriteHeader(http.StatusBadRequest)
			return
		}
		replies[len(sent)-1](w)
	}))
	t.Cleanup(srv.Close)
	c := anthropic.NewClient(option.WithBaseURL(srv.URL), option.WithAPIKey("test-key"))
	return &c, &sent
}

func message(stop, content string) func(http.ResponseWriter) {
	return func(w http.ResponseWriter) {
		w.Header().Set("Content-Type", "application/json")
		fmt.Fprintf(w, `{"id":"msg_1","type":"message","role":"assistant","model":"claude-opus-5-6","stop_reason":%q,"content":[%s],"usage":{"input_tokens":1,"output_tokens":1}}`, stop, content)
	}
}

func text(s string) string {
	b, _ := json.Marshal(s)
	return `{"type":"text","text":` + string(b) + `}`
}

func overloaded(w http.ResponseWriter) {
	w.Header().Set("Content-Type", "application/json")
	w.Header().Set("Retry-After-Ms", "1")
	w.WriteHeader(529)
	fmt.Fprint(w, `{"type":"error","error":{"type":"overloaded_error","message":"Overloaded"}}`)
}

func ask(s string) []anthropic.MessageParam {
	return []anthropic.MessageParam{anthropic.NewUserMessage(anthropic.NewTextBlock(s))}
}

func TestReplySendsWholeHistory(t *testing.T) {
	c, sent := fake(t, message("end_turn", text("On Wednesday.")))
	history := append(ask("I sold FPT on Monday."), anthropic.NewAssistantMessage(anthropic.NewTextBlock("Understood.")))
	history = append(history, ask("When does the cash arrive?")...)
	got, err := Reply(context.Background(), c, history)
	if err != nil || got != "On Wednesday." {
		t.Fatalf("got %q, %v", got, err)
	}
	if !strings.Contains((*sent)[0], "I sold FPT on Monday.") {
		t.Error("the earlier message was not sent again")
	}
}

func TestReplyRetriesWhenOverloaded(t *testing.T) {
	c, sent := fake(t, overloaded, message("end_turn", text("ok")))
	if _, err := Reply(context.Background(), c, ask("hi")); err != nil {
		t.Fatal(err)
	}
	if len(*sent) != 2 {
		t.Errorf("requests = %d, want 2", len(*sent))
	}
}

func TestReplyReturnsErrorAfterLastRetry(t *testing.T) {
	c, sent := fake(t, overloaded, overloaded, overloaded)
	_, err := Reply(context.Background(), c, ask("hi"))
	var apiErr *anthropic.Error
	if !errors.As(err, &apiErr) || apiErr.StatusCode != 529 || len(*sent) != 3 {
		t.Errorf("err = %v after %d requests", err, len(*sent))
	}
}

func TestReplyRejectsCutOffAnswer(t *testing.T) {
	c, _ := fake(t, message("max_tokens", text("The cash arr")))
	if _, err := Reply(context.Background(), c, ask("hi")); !errors.Is(err, errNoAnswer) {
		t.Errorf("err = %v, want errNoAnswer", err)
	}
}

// pieces streams "On Wednesday." in two parts. Without a stop reason the stream just ends.
func pieces(stop string) func(http.ResponseWriter) {
	return func(w http.ResponseWriter) {
		w.Header().Set("Content-Type", "text/event-stream")
		for _, piece := range []string{"On ", "Wednesday."} {
			fmt.Fprintf(w, "event: content_block_delta\ndata: {\"type\":\"content_block_delta\",\"index\":0,\"delta\":{\"type\":\"text_delta\",\"text\":%q}}\n\n", piece)
		}
		if stop != "" {
			fmt.Fprintf(w, "event: message_delta\ndata: {\"type\":\"message_delta\",\"delta\":{\"stop_reason\":%q},\"usage\":{\"output_tokens\":2}}\n\n", stop)
			fmt.Fprint(w, "event: message_stop\ndata: {\"type\":\"message_stop\"}\n\n")
		}
	}
}

func TestStreamShowsPieces(t *testing.T) {
	c, _ := fake(t, pieces("end_turn"))
	var got []string
	if err := Stream(context.Background(), c, ask("hi"), func(s string) { got = append(got, s) }); err != nil {
		t.Fatal(err)
	}
	if len(got) != 2 || strings.Join(got, "") != "On Wednesday." {
		t.Errorf("pieces = %q", got)
	}
}

func TestStreamReportsIncompleteAnswer(t *testing.T) {
	for _, stop := range []string{"max_tokens", ""} {
		c, _ := fake(t, pieces(stop))
		if err := Stream(context.Background(), c, ask("hi"), func(string) {}); !errors.Is(err, errNoAnswer) {
			t.Errorf("stop %q: err = %v, want errNoAnswer", stop, err)
		}
	}
}

func TestClassify(t *testing.T) {
	c, sent := fake(t, message("end_turn", text(`{"kind":"order","order_id":"7"}`)))
	got, err := Classify(context.Background(), c, "Was order 7 matched?")
	if err != nil || got != (Topic{Kind: "order", OrderID: "7"}) {
		t.Fatalf("got %+v, %v", got, err)
	}
	if !strings.Contains((*sent)[0], `"json_schema"`) {
		t.Error("the schema was not sent")
	}
}

type orderBook map[string]string // "customer/order" to status

func (o orderBook) Status(_ context.Context, customerID, orderID string) (string, error) {
	if s, ok := o[customerID+"/"+orderID]; ok {
		return s, nil
	}
	return "", ErrNoSuchOrder
}

func call(id string) string {
	return `{"type":"tool_use","id":"toolu_1","name":"order_status","input":{"order_id":"` + id + `"}}`
}

func TestAnswerUsesTool(t *testing.T) {
	c, sent := fake(t, message("tool_use", call("7")), message("end_turn", text("Order 7 was matched.")))
	got, err := Answer(context.Background(), c, orderBook{"an/7": "matched"}, "an", "Was order 7 matched?", []Passage{{"cancel", "An order can be cancelled."}})
	if err != nil || got != "Order 7 was matched." {
		t.Fatalf("got %q, %v", got, err)
	}
	if !strings.Contains((*sent)[0], "An order can be cancelled.") {
		t.Error("the passage was not sent")
	}
	if !strings.Contains((*sent)[1], `"matched"`) {
		t.Error("the tool result was not sent back")
	}
}

func TestAnswerHidesOrdersOfOthers(t *testing.T) {
	c, sent := fake(t, message("tool_use", call("7")), message("end_turn", text("I cannot find it.")))
	if _, err := Answer(context.Background(), c, orderBook{"binh/7": "matched"}, "an", "Was order 7 of Binh matched?", nil); err != nil {
		t.Fatal(err)
	}
	if !strings.Contains((*sent)[1], "no such order") || !strings.Contains((*sent)[1], `"is_error":true`) {
		t.Error("the model was not told that the order is unknown")
	}
}

var errDown = errors.New("dial tcp 10.0.0.5:5432: connection refused")

type brokenOrders struct{}

func (brokenOrders) Status(context.Context, string, string) (string, error) { return "", errDown }

func TestAnswerReturnsBackendFailure(t *testing.T) {
	c, sent := fake(t, message("tool_use", call("7")))
	if _, err := Answer(context.Background(), c, brokenOrders{}, "an", "Was order 7 matched?", nil); !errors.Is(err, errDown) {
		t.Errorf("err = %v, want errDown", err)
	}
	if len(*sent) != 1 {
		t.Errorf("requests = %d, want 1: the model must not see the failure", len(*sent))
	}
}

func TestAnswerStopsAfterMaxSteps(t *testing.T) {
	replies := make([]func(http.ResponseWriter), maxSteps)
	for i := range replies {
		replies[i] = message("tool_use", call("7"))
	}
	c, _ := fake(t, replies...)
	if _, err := Answer(context.Background(), c, orderBook{"an/7": "matched"}, "an", "?", nil); !errors.Is(err, errNoAnswer) {
		t.Errorf("err = %v, want errNoAnswer", err)
	}
}
