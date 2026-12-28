import itertools
import random
import unittest

from p22_backtracking import (
    combinations,
    count_sets,
    count_sets_slow,
    order_sizes,
    pairs_of_bits,
    permutations,
    permutations_slow,
    sets_that_sum,
    sets_that_sum_slow,
    subsets,
    unique_sets,
    unique_sets_slow,
)


class BacktrackingTest(unittest.TestCase):
    def test_template_builds_every_row_of_bits(self):
        self.assertEqual(pairs_of_bits(2), [[0, 0], [0, 1], [1, 0], [1, 1]])

    def test_subsets_combinations_permutations_match_itertools(self):
        for n in range(6):
            items = list(range(n))
            every = [list(c) for k in range(n + 1) for c in itertools.combinations(items, k)]
            self.assertEqual(sorted(subsets(items)), sorted(every))
            for size in range(n + 1):
                self.assertEqual(combinations(items, size), [list(c) for c in itertools.combinations(items, size)])
            self.assertEqual(permutations(items), [list(p) for p in itertools.permutations(items)])

    def test_permutations_match_the_filtered_rows(self):
        self.assertEqual(permutations("abcd"), permutations_slow("abcd", [0]))

    def test_pruned_and_unique_sums_match_the_slow_ones(self):
        rng = random.Random(1)
        for _ in range(300):
            prices = [rng.randint(1, 6) for _ in range(rng.randint(0, 8))]
            target = rng.randint(0, 15)
            every = sorted(sorted(s) for s in sets_that_sum_slow(prices, target, [0]))
            self.assertEqual(sorted(sets_that_sum(prices, target, [0])), every)
            self.assertEqual(unique_sets(prices, target, [0]), unique_sets_slow(prices, target, [0]))
            count = count_sets_slow(prices, target, [0])
            self.assertEqual(count_sets(prices, target, [0]), count)
            self.assertEqual(count, len(every))

    def test_equal_prices_can_both_be_taken(self):
        self.assertEqual(unique_sets([20, 20, 30, 50], 70, [0]), [[20, 20, 30], [20, 50]])

    def test_pruning_refuses_prices_that_are_not_positive(self):
        with self.assertRaises(ValueError):
            sets_that_sum([5, -1], 4, [0])
        with self.assertRaises(ValueError):
            unique_sets([0, 4], 4, [0])
    def test_pruning_and_memo_save_the_calls_the_post_reports(self):
        calls = [0]
        sets_that_sum([10, 20, 50, 60], 70, calls)
        self.assertEqual(calls, [9])
        calls = [0]
        count_sets(order_sizes(20), 100, calls)
        self.assertEqual(calls, [1469])


if __name__ == "__main__":
    unittest.main()
