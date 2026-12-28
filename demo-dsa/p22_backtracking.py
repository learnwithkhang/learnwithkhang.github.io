"""Post 16: backtracking. Choose, go on, undo."""

from functools import lru_cache
from itertools import combinations as pick, permutations as order, product
import random


def backtrack(path, choices, is_complete, found):
    if is_complete(path):
        found.append(path.copy())
        return
    for choice in choices(path):
        path.append(choice)
        backtrack(path, choices, is_complete, found)
        path.pop()


def pairs_of_bits(length):
    found = []
    backtrack([], lambda path: (0, 1), lambda path: len(path) == length, found)
    return found


def subsets(items):
    found, path = [], []

    def walk(start):
        found.append(path.copy())
        for i in range(start, len(items)):
            path.append(items[i])
            walk(i + 1)
            path.pop()

    walk(0)
    return found


def permutations(items):
    found, path, used = [], [], [False] * len(items)

    def walk():
        if len(path) == len(items):
            found.append(path.copy())
            return
        for i, item in enumerate(items):
            if not used[i]:
                used[i] = True
                path.append(item)
                walk()
                path.pop()
                used[i] = False

    walk()
    return found


def combinations(items, size):
    found, path = [], []

    def walk(start):
        if len(path) == size:
            found.append(path.copy())
            return
        for i in range(start, len(items)):
            path.append(items[i])
            walk(i + 1)
            path.pop()

    walk(0)
    return found


def permutations_slow(items, tried):
    found = []
    for row in product(items, repeat=len(items)):
        tried[0] += 1
        if len(set(row)) == len(items):
            found.append(list(row))
    return found


def sets_that_sum_slow(prices, target, calls):
    found, path = [], []

    def walk(start):
        calls[0] += 1
        if sum(path) == target:
            found.append(path.copy())
        for i in range(start, len(prices)):
            path.append(prices[i])
            walk(i + 1)
            path.pop()

    walk(0)
    return found


def sets_that_sum(prices, target, calls):
    if min(prices, default=1) <= 0:
        raise ValueError("pruning needs positive prices")
    prices = sorted(prices)
    found, path = [], []

    def walk(start, left):
        calls[0] += 1
        if left == 0:
            found.append(path.copy())
            return
        for i in range(start, len(prices)):
            if prices[i] > left:
                break
            path.append(prices[i])
            walk(i + 1, left - prices[i])
            path.pop()

    walk(0, target)
    return found


def unique_sets_slow(prices, target, calls):
    every = sets_that_sum(prices, target, calls)
    return [list(one) for one in sorted({tuple(one) for one in every})]


def unique_sets(prices, target, calls):
    if min(prices, default=1) <= 0:
        raise ValueError("pruning needs positive prices")
    prices = sorted(prices)
    found, path = [], []

    def walk(start, left):
        calls[0] += 1
        if left == 0:
            found.append(path.copy())
            return
        for i in range(start, len(prices)):
            if i > start and prices[i] == prices[i - 1]:
                continue
            if prices[i] > left:
                break
            path.append(prices[i])
            walk(i + 1, left - prices[i])
            path.pop()

    walk(0, target)
    return found


def count_sets_slow(prices, target, calls):
    def count(i, left):
        calls[0] += 1
        if left == 0:
            return 1
        if i == len(prices) or left < 0:
            return 0
        return count(i + 1, left - prices[i]) + count(i + 1, left)

    return count(0, target)


def count_sets(prices, target, calls):
    @lru_cache(maxsize=None)
    def count(i, left):
        calls[0] += 1
        if left == 0:
            return 1
        if i == len(prices) or left < 0:
            return 0
        return count(i + 1, left - prices[i]) + count(i + 1, left)

    return count(0, target)


def order_sizes(n, seed=16):
    rng = random.Random(seed)
    return [rng.randint(1, 20) for _ in range(n)]


def measured(function, prices, target):
    calls = [0]
    result = function(prices, target, calls)
    return result, calls[0]


def row(label, values):
    print(f"{label:<28}" + "".join(f"{value:>14,}" for value in values))


def demo():
    print("subsets of ABC:", " ".join("".join(s) or "-" for s in subsets("ABC")))
    print("orders of ABC: ", " ".join("".join(s) for s in permutations("ABC")))
    print("pairs from ABC:", " ".join("".join(s) for s in combinations("ABC", 2)))

    sizes = (4, 6, 8)
    print()
    row("all orders of N items, N =", sizes)
    rows_tried, orders = [], []
    for n in sizes:
        tried = [0]
        orders.append(len(permutations_slow(range(n), tried)))
        assert orders[-1] == len(permutations(range(n)))
        rows_tried.append(tried[0])
    row("slow: rows built (N^N)", rows_tried)
    row("fast: orders found (N!)", orders)

    sizes = (10, 15, 20)
    print()
    row("sets that sum to 30, N =", sizes)
    slow = [measured(sets_that_sum_slow, order_sizes(n), 30) for n in sizes]
    fast = [measured(sets_that_sum, order_sizes(n), 30) for n in sizes]
    for (every, _), (cut, _) in zip(slow, fast):
        assert sorted(sorted(s) for s in every) == sorted(cut)
    row("no pruning: calls", [calls for _, calls in slow])
    row("pruning: calls", [calls for _, calls in fast])
    row("sets found", [len(found) for found, _ in fast])

    print()
    prices = [20, 20, 30, 50]
    print("prices", prices, "sum 70")
    print("plain:     ", sets_that_sum(prices, 70, [0]))
    print("skip equal:", unique_sets(prices, 70, [0]))
    print()
    row("ten orders of 10 + ten of 20", [])
    twins = [10] * 10 + [20] * 10
    plain, plain_calls = measured(sets_that_sum, twins, 100)
    unique, unique_calls = measured(unique_sets, twins, 100)
    row("plain: calls, sets", [plain_calls, len(plain)])
    row("skip equal: calls, sets", [unique_calls, len(unique)])

    sizes = (10, 20, 25)
    print()
    row("count sets with sum 100, N =", sizes)
    slow = [measured(count_sets_slow, order_sizes(n), 100) for n in sizes]
    fast = [measured(count_sets, order_sizes(n), 100) for n in sizes]
    assert [c for c, _ in slow] == [c for c, _ in fast]
    row("answer: number of sets", [count for count, _ in fast])
    row("try every path: calls", [calls for _, calls in slow])
    row("with memo: calls", [calls for _, calls in fast])


if __name__ == "__main__":
    demo()
