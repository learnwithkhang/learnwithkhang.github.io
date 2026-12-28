package orders

// CanBuy reports whether cash covers the order value and the fee.
func CanBuy(cash, qty, price int64) bool {
	value := qty * price
	return cash >= value+Fee(value)
}
