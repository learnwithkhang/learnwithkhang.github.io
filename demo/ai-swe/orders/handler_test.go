package orders

import (
	"net/http"
	"net/http/httptest"
	"strings"
	"sync"
	"sync/atomic"
	"testing"
)

func send(h http.Handler, method, path, body string) *httptest.ResponseRecorder {
	rec := httptest.NewRecorder()
	h.ServeHTTP(rec, httptest.NewRequest(method, path, strings.NewReader(body)))
	return rec
}

func TestPlaceOrderCash(t *testing.T) {
	const buy = `{"account_id":"an","side":"buy","symbol":"FPT","qty":100,"price":120000}`
	const oddFee = `{"account_id":"an","side":"buy","symbol":"FPT","qty":100,"price":1001}`
	const huge = `{"account_id":"an","side":"buy","symbol":"FPT","qty":100,"price":100000000000000000}`
	const sell = `{"account_id":"an","side":"sell","symbol":"FPT","qty":100,"price":120000}`
	tests := []struct {
		name string
		cash int64
		body string
		want int
	}{
		{"exact cover", 12_018_000, buy, http.StatusCreated},
		{"1 VND short", 12_017_999, buy, http.StatusUnprocessableEntity},
		{"covers value, not fee", 12_000_000, buy, http.StatusUnprocessableEntity},
		{"fee rounds up, exact", 100_251, oddFee, http.StatusCreated},
		{"fee rounds up, 1 short", 100_250, oddFee, http.StatusUnprocessableEntity},
		{"value overflows", 20_000_000, huge, http.StatusUnprocessableEntity},
		{"sell without cash", 0, sell, http.StatusCreated},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			h := NewHandler(NewStore(map[string]int64{"an": tt.cash}))
			if got := send(h, "POST", "/orders", tt.body).Code; got != tt.want {
				t.Errorf("status = %d, want %d", got, tt.want)
			}
		})
	}
}

func TestRejectedOrderIsNotStored(t *testing.T) {
	h := NewHandler(NewStore(map[string]int64{"an": 0}))
	body := `{"account_id":"an","side":"buy","symbol":"FPT","qty":100,"price":120000}`
	rec := send(h, "POST", "/orders", body)
	if rec.Code != http.StatusUnprocessableEntity {
		t.Errorf("place status = %d, want %d", rec.Code, http.StatusUnprocessableEntity)
	}
	if got, want := strings.TrimSpace(rec.Body.String()), `{"error":"insufficient cash"}`; got != want {
		t.Errorf("body = %s, want %s", got, want)
	}
	if got := send(h, "DELETE", "/orders/1", "").Code; got != http.StatusNotFound {
		t.Errorf("cancel status = %d, want %d", got, http.StatusNotFound)
	}
}

func TestSecondBuyCannotReuseCash(t *testing.T) {
	h := NewHandler(NewStore(map[string]int64{"an": 20_000_000}))
	body := `{"account_id":"an","side":"buy","symbol":"FPT","qty":100,"price":120000}`
	if got := send(h, "POST", "/orders", body).Code; got != http.StatusCreated {
		t.Fatalf("first buy status = %d, want %d", got, http.StatusCreated)
	}
	if got := send(h, "POST", "/orders", body).Code; got != http.StatusUnprocessableEntity {
		t.Errorf("second buy status = %d, want %d", got, http.StatusUnprocessableEntity)
	}
}

func TestCancelReturnsCash(t *testing.T) {
	s := NewStore(map[string]int64{"an": 20_000_000})
	h := NewHandler(s)
	check := func(method, path, body string, wantCode int, wantCash int64) {
		t.Helper()
		if got := send(h, method, path, body).Code; got != wantCode {
			t.Errorf("%s %s status = %d, want %d", method, path, got, wantCode)
		}
		if got, err := s.Cash("an"); err != nil || got != wantCash {
			t.Errorf("after %s %s cash = %d, %v, want %d", method, path, got, err, wantCash)
		}
	}
	buy := `{"account_id":"an","side":"buy","symbol":"FPT","qty":100,"price":120000}`
	sell := `{"account_id":"an","side":"sell","symbol":"FPT","qty":100,"price":120000}`
	check("POST", "/orders", buy, http.StatusCreated, 7_982_000)
	check("DELETE", "/orders/1", "", http.StatusNoContent, 20_000_000)
	check("DELETE", "/orders/1", "", http.StatusNotFound, 20_000_000) // no double refund
	check("POST", "/orders", sell, http.StatusCreated, 20_000_000)
	check("DELETE", "/orders/2", "", http.StatusNoContent, 20_000_000)
	check("POST", "/orders", buy, http.StatusCreated, 7_982_000)
}

func TestConcurrentBuysCannotOverspend(t *testing.T) {
	h := NewHandler(NewStore(map[string]int64{"an": 20_000_000}))
	body := `{"account_id":"an","side":"buy","symbol":"FPT","qty":100,"price":120000}`
	var accepted atomic.Int64
	var wg sync.WaitGroup
	for range 50 {
		wg.Go(func() {
			if send(h, "POST", "/orders", body).Code == http.StatusCreated {
				accepted.Add(1)
			}
		})
	}
	wg.Wait()
	if got := accepted.Load(); got != 1 {
		t.Errorf("accepted = %d, want 1", got)
	}
}

func TestPlaceOrder(t *testing.T) {
	tests := []struct {
		name, body string
		want       int
	}{
		{"valid buy", `{"account_id":"an","side":"buy","symbol":"FPT","qty":100,"price":120000}`, http.StatusCreated},
		{"odd quantity", `{"account_id":"an","side":"buy","symbol":"FPT","qty":150,"price":120000}`, http.StatusBadRequest},
		{"unknown account", `{"account_id":"zz","side":"buy","symbol":"FPT","qty":100,"price":120000}`, http.StatusNotFound},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			h := NewHandler(NewStore(map[string]int64{"an": 20_000_000}))
			if got := send(h, "POST", "/orders", tt.body).Code; got != tt.want {
				t.Errorf("status = %d, want %d", got, tt.want)
			}
		})
	}
}
