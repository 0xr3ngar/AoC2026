# Advent of Code 2026 🎄

Solutions for [Advent of Code 2026](https://adventofcode.com) written in TypeScript. Not really optimal perf, trying to remember how to code because the AI mind virus got to me and I cant code manually for shit...

## Running Solutions

Run a specific day's puzzle:

```bash
bun run day <number> [--part <1|2>]
```

Examples:

```bash
bun run day 1 --part 1   # Runs solves/day1/index.ts for Part 1
bun run day 1 --part 2   # Runs solves/day1/index.ts for Part 2
bun run day 1            # Defaults to Part 1
```

## Project Structure

```text
├── runner.ts        # CLI runner that resolves the day folder and part flag
└── solves/
    └── day1/
        ├── index.ts # Solution code
        └── input    # Puzzle input
```