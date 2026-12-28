# TypeScript post and three DSA pattern posts

Date: 2026-12-28. Status: **outline approved by Khang (2026-12-28).**

## Intent

Khang asked which interview topics the series still miss. He picked TypeScript and algorithm patterns to do first;
behavioural interviews and OOP/SOLID/design patterns come later and are out of scope here.

## 1. `fe-typescript`: TypeScript

Frontend series, post 6 of 9, after `fe-javascript-browser` and before the React posts. Same shape as posts 2-5
(`2026-12-28-frontend-foundations-react-design.md`): a full review ordered by the subject.
Opens with: in JavaScript a wrong type is only found when the line runs. How do we find out earlier?

1. What TypeScript does and does not do: checked before running, types erased at run time
2. Basic types, inference, `any`, `unknown`, `never`
3. Objects: `interface` and `type`, structural typing
4. Unions, literal types and narrowing
5. Discriminated unions: states that cannot happen
6. Function types
7. Generics
8. `keyof`, `typeof`, `Partial`, `Pick`, `Omit`, `Record`
9. Mapped and conditional types, enough to read them
10. Data from an API: why `as` is not safe, checking at run time
11. TypeScript with React: props, events, state, refs. React is taught from the next post, so one line says what each is and
    that the reader can come back to this section
12. `strict` and common mistakes

Leaves open: the data now has the right shape, but the page still has to be updated by hand in several places (React).

## 2. DSA posts 15-17: patterns

After post 14 and before the interview rounds, which become posts 18-23. Python, code in `demo-dsa/`, tested.

| Post | Sections |
|---|---|
| `dsa-array-patterns` | two pointers; sliding window; prefix sums; merging intervals; monotonic stack; fast and slow pointers |
| `dsa-backtracking` | the tree of choices; choose, go on, undo; subsets, permutations, combinations; pruning; skipping duplicates; when dynamic programming fits better |
| `dsa-graph-patterns` | a grid is a graph; BFS from many starts; topological sort and finding a cycle; union-find; which one to choose |

Each pattern follows one line of reasoning: signs in the question → slow way → fast way → code → common mistakes.

The interview rounds use "longest substring without repeats" (round 2), "count the islands" (round 4) and "fewest notes"
(round 5) as their problems. The new posts teach the pattern on another problem and do not solve those.

## Shared shape

Bilingual, a definition blockquote under every numbered heading, figures and a few demos, `Remember this`, `Asked in interviews`,
25 questions (`track: interview`: 10 direct + 15 in three situations with a map). `draft: true` until Khang publishes.

## Approaches

| Approach | Gives | Costs |
|---|---|---|
| **A. New posts inside the two existing series (chosen)** | read in order, reuse earlier posts | later posts get new numbers |
| B. A separate "patterns" series | no renumbering | splits one subject in two places |

## Rollout

Lead: spec, series data, ladder, bridges. One writer agent per post, in parallel. Lead reads every Vietnamese half, runs
every check and looks at every figure and demo. Published only after Khang approves.
