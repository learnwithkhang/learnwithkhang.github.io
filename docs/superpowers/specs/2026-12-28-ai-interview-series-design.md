# AI for software engineers: interview series (11 posts)

Date: 2026-12-28. Status: **approved by Khang (2026-12-28).**
Items marked (call) are AI's proposals, not Khang's words.

## Intent (Khang, 2026-12-28)

- A series for interviews: hiring for software engineers now always asks about using AI.
- Both areas: using AI to write code, and building features with AI. Claude is the preferred tool.
- Part 1 draws on the Claude docs and other reputable sources. Part 2 stays basic: the goal is not an AI Engineer job.
- Interviewers ask how you have applied AI at work, more than they ask about knowledge. Posts 3-7 carry the weight; post 8 is the target.
- **The posts must connect with each other.**
- It must teach how to use Claude Code in practice, not only how to configure it.
- The series must explain what an LLM is and why it can produce text (added after the first draft buried it in one section).

## Goals and non-goals

- After part 1 the reader can explain how they work with AI, how they check its output, and when they do not use it.
- After part 2 the reader can explain and sketch a simple LLM feature at the level of a software engineer.
- Not covered: fine-tuning, training, the maths inside transformers (the idea is explained in post 1), complex multi-agent systems, vector database internals.
- Failure would be: a list of Claude Code features, invented personal stories, or numbers without year and limits.

## Approaches

| Approach | Trade-off |
|---|---|
| **A. One series, two parts (taken; Khang amended its scope)** | Part 2 can build on part 1; longer |
| B. Two series | Separate, but LLM basics are duplicated or split |
| C. Questions and answers only | Fast, but weak on follow-up questions |

## How the posts connect

Three threads. Every post must carry all three; a post that could be read in any order has failed.

**1. Each post answers the question the previous one left open.**

| # | Post | Opens from | Leaves open |
|---|---|---|---|
| 1 | What an LLM is and how it writes text | - | It only produces text. How does it edit files and run tests? |
| 2 | From LLM to coding agent | a model only writes text | I understand the loop. How do I use one on a real repo? |
| 3 | Using Claude Code day to day | the loop, seen in a real session | It runs, but the result is not what I wanted. How do I ask better? |
| 4 | Giving work to an AI | vague request, wrong result | I repeat the same instructions every session |
| 5 | Making Claude Code fit your project | repeated instructions | It now works fast and alone. Is the code right? |
| 6 | Checking AI-written code | output may be wrong | Correct code can still leak data or do damage on the way |
| 7 | Risks, and when not to use AI | the agent has real permissions | I have a full way of working. How do I explain it? |
| 8 | Answering interview questions about AI | posts 1-7 as evidence | "Have you built anything with an LLM?" |
| 9 | Calling the Claude API | using a model becomes building on one | The model does not know the customer's orders or the trading rules |
| 10 | RAG and tool use | missing knowledge | It works in a demo. How do I know it works for users? |
| 11 | Taking it to production | quality, cost, safety | closes the series with a map: question -> post and section |

**2. One small system runs through all eleven.** Khang chose the stock trading domain. A Go order service at a made-up broker.
- Posts 1-7: one task, "check buying power in `POST /orders` before accepting a buy order", goes from request to safe merge.
- Post 8: that task is retold as a sample answer, labelled as an example.
- Posts 9-11: the same broker gets a read-only assistant: "is my order filled?" (tool) and "when does the money arrive after I sell?"
  (RAG). It never places orders and never gives investment advice.
- Market rules are checked against official sources when written. No code, process or name from a real employer.

The example illustrates; sections follow the structure of the subject, not a day-by-day story.

**3. Ideas from part 1 return in part 2.** This is why it is one series.

| Learned while using AI | Returns while building |
|---|---|
| The model predicts from its context and can be wrong (1) | RAG supplies the missing facts (10) |
| Context is limited (2, 4) | RAG picks what goes into the context (10) |
| The agent loop: read, act, check (2) | Tool use is the same loop, written by you (10) |
| A clear definition of done (4) | Structured output and a schema (9) |
| Tests as a check the agent can run (6) | Evals (11) |
| Permissions and prompt injection (7) | Limits on tools, untrusted input (11) |

Each return links back to the exact section.

## Sections

The full outline of all 11 posts is in `2026-12-28-ai-interview-series-outline.md` (Vietnamese); it is the source of truth.
Slugs in order (call): `ai-swe-what-is-an-llm`, `ai-swe-from-llm-to-agent`, `ai-swe-using-claude-code`, `ai-swe-giving-work`,
`ai-swe-customising-claude-code`, `ai-swe-checking-code`, `ai-swe-risks`, `ai-swe-interview-answers`, `ai-swe-calling-the-api`,
`ai-swe-rag-and-tools`, `ai-swe-production`.

## Sources and facts

- Claude docs: best practices, how Claude Code works, memory, security, features overview, tool use, prompt engineering.
- Anthropic Engineering: Building effective agents (2024-12), Effective context engineering (2025-09).
- OWASP Top 10 for LLM Applications, Simon Willison on the lethal trifecta, Google's code review guide.
- METR 2025 trial **together with** its February 2026 update, Stack Overflow 2025 survey, DORA 2025. The DORA report itself has not been
  read, only its landing page: read it before quoting more than "amplifier".
- Product details change fast: check them against the docs on the day of writing, put that date in the post, and teach the
  principle first. Claude API code follows the current docs, not memory.

## Format

- The current house template: bilingual, each numbered section opens with an unlabelled definition and closes with an interview
  line, figures on the page, `Remember this`, 5 `<InterviewQ>`, quiz of 25 (5 sets, `track: interview`, right answers not the longest).
- Samples in Go (call), as in the Network series. Slug prefix `ai-swe-` (call), so it is not confused with `ai-trading-*`.
- A ladder script checks that no post uses a term a later post owns (call).

## Order of work

1. Prose of post 1, approved by Khang before any figure or quiz.
2. Posts 2-8, then 9-11, each with figures and quiz. Read all eleven in one pass at the end, only for the connections.
3. `draft: true` until Khang says to publish. No push, PR or merge without asking.
