package orders

import (
	"errors"
	"sync"
)

// ErrNoAccount is returned when an account does not exist.
var ErrNoAccount = errors.New("account not found")

// ErrInsufficientCash is returned when cash does not cover a buy order.
var ErrInsufficientCash = errors.New("insufficient cash")

// ErrNoOrder is returned when an order does not exist or is no longer open.
var ErrNoOrder = errors.New("open order not found")

// Order is one buy or sell order. Price is in VND per share.
type Order struct {
	ID        int64  `json:"id"`
	AccountID string `json:"account_id"`
	Side      string `json:"side"`
	Symbol    string `json:"symbol"`
	Qty       int64  `json:"qty"`
	Price     int64  `json:"price"`
	Status    string `json:"status"`

	reserved int64 // cash held by a buy order, returned on cancel
}

// Store keeps accounts and orders in memory.
type Store struct {
	mu     sync.Mutex
	cash   map[string]int64
	orders map[int64]*Order
	nextID int64
}

// NewStore returns a store with the given cash per account.
func NewStore(cash map[string]int64) *Store {
	return &Store{cash: cash, orders: map[int64]*Order{}}
}

// Cash returns the available cash of an account.
func (s *Store) Cash(accountID string) (int64, error) {
	s.mu.Lock()
	defer s.mu.Unlock()
	c, ok := s.cash[accountID]
	if !ok {
		return 0, ErrNoAccount
	}
	return c, nil
}

// Place saves a new open order and returns it with its ID. A buy order takes
// its value plus fee out of the account's cash.
func (s *Store) Place(o Order) (Order, error) {
	// One lock covers check, deduction and save, so concurrent orders cannot spend the same cash.
	s.mu.Lock()
	defer s.mu.Unlock()
	cash, ok := s.cash[o.AccountID]
	if !ok {
		return Order{}, ErrNoAccount
	}
	if o.Side == "buy" {
		// The price > cash/qty test comes first so that qty*price cannot overflow.
		if o.Price > cash/o.Qty || o.Qty*o.Price+Fee(o.Qty*o.Price) > cash {
			return Order{}, ErrInsufficientCash
		}
		o.reserved = o.Qty*o.Price + Fee(o.Qty*o.Price)
		s.cash[o.AccountID] = cash - o.reserved
	}
	s.nextID++
	o.ID = s.nextID
	o.Status = "open"
	s.orders[o.ID] = &o
	return o, nil
}

// Cancel closes an open order and returns the cash it holds.
func (s *Store) Cancel(id int64) error {
	s.mu.Lock()
	defer s.mu.Unlock()
	o, ok := s.orders[id]
	if !ok || o.Status != "open" {
		return ErrNoOrder
	}
	o.Status = "cancelled"
	s.cash[o.AccountID] += o.reserved
	return nil
}
