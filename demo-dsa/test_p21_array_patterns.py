import random
import unittest

from p21_array_patterns import (
    count_stretches,
    count_stretches_slow,
    days_until_higher,
    days_until_higher_slow,
    largest_banner,
    largest_banner_slow,
    loops,
    loops_with_set,
    merge,
    merge_slow,
    shortest_run,
    shortest_run_slow,
)


def numbers(low, high):
    return [random.randint(low, high) for _ in range(random.randint(0, 12))]


class ArrayPatternsTest(unittest.TestCase):
    def setUp(self):
        random.seed(21)

    def test_examples_in_the_post(self):
        self.assertEqual(largest_banner([3, 7, 2, 5, 4, 6]), 24)
        self.assertEqual(shortest_run([2, 3, 1, 2, 4, 3], 7), 2)
        self.assertEqual(count_stretches([3, -1, -2, 4, -2], 2), 4)
        self.assertEqual(merge([(13, 15), (9, 11), (10, 12), (15, 16)]), [(9, 12), (13, 16)])
        self.assertEqual(days_until_higher([31, 29, 28, 30, 33, 32]), [4, 2, 1, 1, 0, 0])

    def test_fast_matches_slow_on_random_input(self):
        for _ in range(2000):
            items = numbers(0, 9)
            target = random.randint(1, 30)
            self.assertEqual(largest_banner(items), largest_banner_slow(items), items)
            self.assertEqual(shortest_run(items, target), shortest_run_slow(items, target), (items, target))
            self.assertEqual(days_until_higher(items), days_until_higher_slow(items), items)
            flows = numbers(-5, 5)
            want = random.randint(-6, 6)
            self.assertEqual(count_stretches(flows, want), count_stretches_slow(flows, want), (flows, want))
            windows = [(start, start + random.randint(0, 4)) for start in numbers(0, 30)]
            self.assertEqual(merge(windows), merge_slow(windows), windows)

    def test_window_is_wrong_with_negative_numbers(self):
        self.assertEqual(shortest_run_slow([-3, 2], 2), 1)
        self.assertEqual(shortest_run([-3, 2], 2), 0)

    def test_loops_matches_the_set(self):
        for _ in range(2000):
            size = random.randint(1, 8)
            redirects = {page: random.randrange(size + 2) for page in range(size) if random.random() < 0.85}
            self.assertEqual(loops(redirects, 0), loops_with_set(redirects, 0), redirects)


if __name__ == "__main__":
    unittest.main()
