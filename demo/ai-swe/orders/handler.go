// Package orders is a teaching example for the AI series on the blog.
// It has no login and does not check who owns an order, so it must not be deployed.
package orders

import (
	"encoding/json"
	"errors"
	"net/http"
	"strconv"
)

// NewHandler returns the HTTP routes of the order service.
func NewHandler(s *Store) http.Handler {
	mux := http.NewServeMux()
	mux.HandleFunc("POST /orders", placeOrder(s))
	mux.HandleFunc("DELETE /orders/{id}", cancelOrder(s))
	return mux
}

func placeOrder(s *Store) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		var o Order
		if err := json.NewDecoder(r.Body).Decode(&o); err != nil {
			writeError(w, http.StatusBadRequest, "invalid JSON")
			return
		}
		if o.Side != "buy" && o.Side != "sell" {
			writeError(w, http.StatusBadRequest, "side must be buy or sell")
			return
		}
		if o.Qty <= 0 || o.Qty%100 != 0 || o.Price <= 0 {
			writeError(w, http.StatusBadRequest, "qty must be a multiple of 100 and price must be positive")
			return
		}
		placed, err := s.Place(o)
		switch {
		case errors.Is(err, ErrNoAccount):
			writeError(w, http.StatusNotFound, err.Error())
		case errors.Is(err, ErrInsufficientCash):
			writeError(w, http.StatusUnprocessableEntity, err.Error())
		case err != nil:
			writeError(w, http.StatusInternalServerError, "internal error")
		default:
			writeJSON(w, http.StatusCreated, placed)
		}
	}
}

func cancelOrder(s *Store) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		id, err := strconv.ParseInt(r.PathValue("id"), 10, 64)
		if err != nil {
			writeError(w, http.StatusBadRequest, "invalid order id")
			return
		}
		if err := s.Cancel(id); err != nil {
			writeError(w, http.StatusNotFound, err.Error())
			return
		}
		w.WriteHeader(http.StatusNoContent)
	}
}

func writeJSON(w http.ResponseWriter, status int, v any) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	json.NewEncoder(w).Encode(v)
}

func writeError(w http.ResponseWriter, status int, msg string) {
	writeJSON(w, status, map[string]string{"error": msg})
}
