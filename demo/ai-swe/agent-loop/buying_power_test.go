package orders

import "testing"

func TestCanBuy(t *testing.T) {
	const qty, price = 100, 120_000 // order value 12,000,000; fee 18,000
	tests := []struct {
		name string
		cash int64
		want bool
	}{
		{"plenty of cash", 20_000_000, true},
		{"covers value and fee exactly", 12_018_000, true},
		{"covers value but not fee", 12_000_000, false},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := CanBuy(tt.cash, qty, price); got != tt.want {
				t.Errorf("CanBuy(%d) = %v, want %v", tt.cash, got, tt.want)
			}
		})
	}
}
