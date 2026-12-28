"""Post 17: graph patterns: grids, many starts, ordering jobs and union-find."""

import random
from collections import deque

MAZE = [
    "S..#....",
    ".#.#.##.",
    ".#...#..",
    ".####.#.",
    "......#E",
]

FLOOR = [
    "E.....#.",
    ".###..#.",
    "...#....",
    ".#...##.",
    ".#.#...E",
]

JOBS = {
    "report": ["pnl", "risk"],
    "risk": ["positions", "prices"],
    "pnl": ["positions", "prices"],
    "positions": ["trades"],
    "prices": [],
    "trades": [],
}


def neighbours(grid, row, col):
    for r, c in ((row - 1, col), (row + 1, col), (row, col - 1), (row, col + 1)):
        if 0 <= r < len(grid) and 0 <= c < len(grid[0]) and grid[r][c] != "#":
            yield r, c


def escape_every_path(maze, start):
    path, steps = {start}, 0

    def walk(row, col):
        nonlocal steps
        steps += 1
        if maze[row][col] == "E":
            return 0
        best = None
        for square in neighbours(maze, row, col):
            if square not in path:
                path.add(square)
                rest = walk(*square)
                path.remove(square)
                if rest is not None and (best is None or rest + 1 < best):
                    best = rest + 1
        return best

    return walk(*start), steps


def escape_bfs(maze, start):
    queue = deque([(start, 0)])
    seen = {start}
    steps = 0
    while queue:
        (row, col), moves = queue.popleft()
        steps += 1
        if maze[row][col] == "E":
            return moves, steps
        for square in neighbours(maze, row, col):
            if square not in seen:
                seen.add(square)
                queue.append((square, moves + 1))
    return None, steps


def exits(floor):
    return [(r, c) for r, line in enumerate(floor) for c, mark in enumerate(line) if mark == "E"]


def distances_from(floor, starts):
    distance = {square: 0 for square in starts}
    queue = deque(starts)
    steps = 0
    while queue:
        row, col = queue.popleft()
        steps += 1
        for square in neighbours(floor, row, col):
            if square not in distance:
                distance[square] = distance[row, col] + 1
                queue.append(square)
    return distance, steps


def nearest_exit_one_by_one(floor):
    best, steps = {}, 0
    for door in exits(floor):
        distance, used = distances_from(floor, [door])
        steps += used
        for square, moves in distance.items():
            best[square] = min(moves, best.get(square, moves))
    return best, steps


def nearest_exit_together(floor):
    return distances_from(floor, exits(floor))


def order_by_scanning(needs):
    done, order, steps = set(), [], 0
    while len(order) < len(needs):
        for job, before in needs.items():
            steps += 1
            if job not in done and all(other in done for other in before):
                done.add(job)
                order.append(job)
                break
        else:
            return None, steps
    return order, steps


def order_by_counting(needs):
    waiting = {job: len(before) for job, before in needs.items()}
    unlocks = {job: [] for job in needs}
    for job, before in needs.items():
        for other in before:
            unlocks[other].append(job)
    ready = deque(job for job in needs if waiting[job] == 0)
    order, steps = [], 0
    while ready:
        job = ready.popleft()
        order.append(job)
        steps += 1
        for later in unlocks[job]:
            steps += 1
            waiting[later] -= 1
            if waiting[later] == 0:
                ready.append(later)
    return (order if len(order) == len(needs) else None), steps


def same_group_by_search(linked, first, second):
    seen, queue, steps = {first}, deque([first]), 0
    while queue:
        account = queue.popleft()
        steps += 1
        if account == second:
            return True, steps
        for other in linked.get(account, []):
            if other not in seen:
                seen.add(other)
                queue.append(other)
    return False, steps


class DisjointSet:
    def __init__(self, items):
        self.parent = {item: item for item in items}
        self.size = {item: 1 for item in self.parent}
        self.groups = len(self.parent)
        self.steps = 0

    def find(self, item):
        root = item
        self.steps += 1
        while self.parent[root] != root:
            root = self.parent[root]
            self.steps += 1
        while self.parent[item] != root:
            self.parent[item], item = root, self.parent[item]
        return root

    def union(self, first, second):
        a, b = self.find(first), self.find(second)
        if a == b:
            return False
        if self.size[a] < self.size[b]:
            a, b = b, a
        self.parent[b] = a
        self.size[a] += self.size[b]
        self.groups -= 1
        return True


def open_room(side):
    rows = ["." * side for _ in range(side)]
    rows[-1] = rows[-1][:-1] + "E"
    return rows


def hall(width, doors):
    rows = [["."] * width for _ in range(width)]
    for i in range(doors):
        rows[0][i * width // doors] = "E"
    return ["".join(row) for row in rows]


def job_chain(count):
    """Each job needs the one before it, listed last job first."""
    return {i: ([i - 1] if i else []) for i in reversed(range(count))}


def link_and_ask(count, seed=1):
    """Link accounts one by one and ask one question after every link."""
    rng = random.Random(seed)
    groups, linked = DisjointSet(range(count)), {}
    search_steps = 0
    for account in range(1, count):
        other = rng.randrange(account)
        groups.union(account, other)
        linked.setdefault(account, []).append(other)
        linked.setdefault(other, []).append(account)
        first, second = rng.randrange(account + 1), rng.randrange(account + 1)
        answer, steps = same_group_by_search(linked, first, second)
        search_steps += steps
        assert answer == (groups.find(first) == groups.find(second))
    return search_steps, groups.steps


def main():
    print("shortest way out of the maze:", escape_bfs(MAZE, (0, 0))[0], "moves")
    print("order of the jobs:", " > ".join(order_by_counting(JOBS)[0]))

    print("\nopen room, side x side         3x3         4x4         5x5         6x6")
    rooms = [open_room(side) for side in (3, 4, 5, 6)]
    print("every path: steps   " + "".join(f"{escape_every_path(r, (0, 0))[1]:>12,}" for r in rooms))
    print("BFS: steps          " + "".join(f"{escape_bfs(r, (0, 0))[1]:>12,}" for r in rooms))

    print("\n100x100 hall, exits           1        4       16       64")
    halls = [hall(100, doors) for doors in (1, 4, 16, 64)]
    print("one by one: steps   " + "".join(f"{nearest_exit_one_by_one(h)[1]:>9,}" for h in halls))
    print("together: steps     " + "".join(f"{nearest_exit_together(h)[1]:>9,}" for h in halls))

    print("\njobs in a chain             100    1,000    5,000")
    chains = [job_chain(n) for n in (100, 1_000, 5_000)]
    print("scanning: steps   " + "".join(f"{order_by_scanning(c)[1]:>11,}" for c in chains))
    print("counting: steps   " + "".join(f"{order_by_counting(c)[1]:>11,}" for c in chains))

    print("\naccounts                    100    1,000    5,000")
    results = [link_and_ask(n) for n in (100, 1_000, 5_000)]
    print("search: steps     " + "".join(f"{search:>11,}" for search, _ in results))
    print("union-find: steps " + "".join(f"{union:>11,}" for _, union in results))


if __name__ == "__main__":
    main()
