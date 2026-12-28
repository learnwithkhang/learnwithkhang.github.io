package orders

// feeRate is the assumed brokerage fee in basis points: 15 means 0.15%.
const feeRate = 15

// Fee returns the fee for an order value in VND, rounded up.
func Fee(value int64) int64 {
	return (value*feeRate + 9999) / 10000
}
