import random
import unittest

from p23_graph_patterns import (
    FLOOR,
    JOBS,
    MAZE,
    DisjointSet,
    escape_bfs,
    escape_every_path,
    link_and_ask,
    nearest_exit_one_by_one,
    nearest_exit_together,
    order_by_counting,
    order_by_scanning,
    same_group_by_search,
)


def random_grid(rng, rows, cols):
    return ["".join(rng.choice("...#E") for _ in range(cols)) for _ in range(rows)]


class GraphPatternsTest(unittest.TestCase):
    def test_bfs_finds_the_same_shortest_way_out_as_trying_every_path(self):
        self.assertEqual(escape_bfs(MAZE, (0, 0))[0], escape_every_path(MAZE, (0, 0))[0])
        rng = random.Random(1)
        for _ in range(300):
            grid = random_grid(rng, rng.randint(1, 4), rng.randint(1, 4))
            grid[0] = "." + grid[0][1:]
            self.assertEqual(escape_bfs(grid, (0, 0))[0], escape_every_path(grid, (0, 0))[0], grid)

    def test_starting_from_every_exit_at_once_gives_the_same_distances(self):
        rng = random.Random(2)
        grids = [random_grid(rng, rng.randint(1, 6), rng.randint(1, 6)) for _ in range(300)]
        for grid in grids + [FLOOR]:
            self.assertEqual(nearest_exit_together(grid)[0], nearest_exit_one_by_one(grid)[0], grid)

    def test_both_orderings_respect_every_need_and_agree_on_cycles(self):
        rng = random.Random(3)
        graphs = [JOBS]
        for _ in range(500):
            count = rng.randint(1, 6)
            graphs.append({job: [o for o in range(count) if rng.random() < 0.2] for job in range(count)})
        for needs in graphs:
            fast, slow = order_by_counting(needs)[0], order_by_scanning(needs)[0]
            self.assertEqual(fast is None, slow is None, needs)
            for order in (fast, slow):
                if order is not None:
                    self.assertEqual(sorted(order, key=str), sorted(needs, key=str))
                    for job, before in needs.items():
                        for other in before:
                            self.assertLess(order.index(other), order.index(job))

    def test_union_find_agrees_with_a_search_after_every_link(self):
        rng = random.Random(4)
        for _ in range(100):
            count = rng.randint(2, 12)
            groups, linked = DisjointSet(range(count)), {}
            for _ in range(count):
                a, b = rng.randrange(count), rng.randrange(count)
                groups.union(a, b)
                linked.setdefault(a, []).append(b)
                linked.setdefault(b, []).append(a)
                for x in range(count):
                    for y in range(count):
                        self.assertEqual(groups.find(x) == groups.find(y), same_group_by_search(linked, x, y)[0])
            roots = {groups.find(x) for x in range(count)}
            self.assertEqual(groups.groups, len(roots))
    def test_both_union_find_rules_keep_the_steps_the_post_reports(self):
        self.assertEqual(link_and_ask(100), (2652, 681))


if __name__ == "__main__":
    unittest.main()
