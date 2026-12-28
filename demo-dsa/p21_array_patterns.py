"""Post 15 (array patterns): six problems, each the slow way and the pattern way."""


def largest_banner_slow(poles):
    best = 0
    for left in range(len(poles)):
        for right in range(left + 1, len(poles)):
            best = max(best, (right - left) * min(poles[left], poles[right]))
    return best


def largest_banner(poles):
    left, right = 0, len(poles) - 1
    best = 0
    while left < right:
        first, second = poles[left], poles[right]
        best = max(best, (right - left) * min(first, second))
        if first <= second:
            left += 1
        else:
            right -= 1
    return best


def shortest_run_slow(volumes, target):
    best = 0
    for start in range(len(volumes)):
        total = 0
        for end in range(start, len(volumes)):
            total += volumes[end]
            if total >= target:
                length = end - start + 1
                if best == 0 or length < best:
                    best = length
                break
    return best


def shortest_run(volumes, target):
    """Needs volumes >= 0 and target > 0. Returns 0 when no run reaches it."""
    best = total = left = 0
    for right in range(len(volumes)):
        total += volumes[right]
        while total >= target:
            length = right - left + 1
            if best == 0 or length < best:
                best = length
            total -= volumes[left]
            left += 1
    return best


def count_stretches_slow(flows, target):
    count = 0
    for start in range(len(flows)):
        total = 0
        for end in range(start, len(flows)):
            total += flows[end]
            if total == target:
                count += 1
    return count


def count_stretches(flows, target):
    seen = {0: 1}
    total = count = 0
    for flow in flows:
        total += flow
        count += seen.get(total - target, 0)
        seen[total] = seen.get(total, 0) + 1
    return count


def overlaps(first, second):
    return first[0] <= second[1] and second[0] <= first[1]


def merge_slow(windows):
    merged = list(windows)
    changed = True
    while changed:
        changed = False
        for i in range(len(merged)):
            for j in range(i + 1, len(merged)):
                if overlaps(merged[i], merged[j]):
                    other = merged.pop(j)
                    merged[i] = (min(merged[i][0], other[0]), max(merged[i][1], other[1]))
                    changed = True
                    break
            if changed:
                break
    return sorted(merged)


def merge(windows):
    merged = []
    for start, end in sorted(windows):
        if merged and overlaps(merged[-1], (start, end)):
            merged[-1] = (merged[-1][0], max(merged[-1][1], end))
        else:
            merged.append((start, end))
    return merged


def days_until_higher_slow(prices):
    waits = [0] * len(prices)
    for day in range(len(prices)):
        for later in range(day + 1, len(prices)):
            if prices[later] > prices[day]:
                waits[day] = later - day
                break
    return waits


def days_until_higher(prices):
    waits = [0] * len(prices)
    waiting = []
    for day in range(len(prices)):
        while waiting and prices[day] > prices[waiting[-1]]:
            earlier = waiting.pop()
            waits[earlier] = day - earlier
        waiting.append(day)
    return waits


def loops_with_set(redirects, start):
    seen = set()
    page = start
    while page in redirects:
        if page in seen:
            return True
        seen.add(page)
        page = redirects[page]
    return False


def loops(redirects, start):
    slow = fast = start
    while fast in redirects and redirects[fast] in redirects:
        slow = redirects[slow]
        fast = redirects[redirects[fast]]
        if slow == fast:
            return True
    return False


class CountedList(list):
    """A list that counts how many items are read from it."""

    reads = 0

    def __getitem__(self, index):
        self.reads += 1
        return super().__getitem__(index)

    def __iter__(self):
        for item in super().__iter__():
            self.reads += 1
            yield item


class CountedDict(dict):
    reads = 0

    def __getitem__(self, key):
        self.reads += 1
        return super().__getitem__(key)


def reads(function, items, *args):
    counted = CountedDict(items) if isinstance(items, dict) else CountedList(items)
    function(counted, *args)
    return counted.reads


def overlap_checks(function, windows):
    global overlaps
    real, calls = overlaps, 0

    def counting(first, second):
        nonlocal calls
        calls += 1
        return real(first, second)

    overlaps = counting
    try:
        function(windows)
    finally:
        overlaps = real
    return calls


def half_apart_half_piled(size):
    """Windows apart from each other, then windows that all overlap: every merge rescans the first half."""
    half = size // 2
    apart = [(10 * i, 10 * i + 1) for i in range(half)]
    return apart + [(100_000, 100_001)] * (size - half)


def main():
    sizes = [100, 200, 400]
    rows = [
        ("banner", lambda n: list(range(1, n + 1)), largest_banner_slow, largest_banner, ()),
        ("shortest run", lambda n: [1] * n, shortest_run_slow, shortest_run, (None,)),
        ("count stretches", lambda n: [1] * n, count_stretches_slow, count_stretches, (5,)),
        ("days until higher", lambda n: list(range(n, 0, -1)), days_until_higher_slow, days_until_higher, ()),
    ]
    print("items read from the input, slow -> fast")
    print(f"{'N =':<20}" + "".join(f"{n:>24,}" for n in sizes))
    for name, make, slow, fast, args in rows:
        cells = []
        for n in sizes:
            extra = tuple(n // 2 if a is None else a for a in args)
            cells.append(f"{reads(slow, make(n), *extra):,} -> {reads(fast, make(n), *extra):,}")
        print(f"{name:<20}" + "".join(f"{c:>24}" for c in cells))
    print()
    print("overlap checks, slow -> fast (the sort is not counted)")
    cells = [f"{overlap_checks(merge_slow, half_apart_half_piled(n)):,} -> {overlap_checks(merge, half_apart_half_piled(n)):,}" for n in sizes]
    print(f"{'merge windows':<20}" + "".join(f"{c:>24}" for c in cells))
    print()
    print("redirect lookups and pages remembered, set -> two pointers")
    cells = []
    for n in sizes:
        chain = {page: page + 1 for page in range(n)}
        chain[n - 1] = 0
        cells.append(f"{reads(loops_with_set, chain, 0):,} / {n:,} -> {reads(loops, chain, 0):,} / 2")
    print(f"{'redirect loop':<20}" + "".join(f"{c:>24}" for c in cells))


if __name__ == "__main__":
    main()
