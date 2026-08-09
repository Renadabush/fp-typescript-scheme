# Principles of Programming Languages – Home Assignment 1

This repository contains my solution to Home Assignment 1 for the course **Principles of Programming Languages (PPL252)**. The assignment explores core programming-language concepts — programming paradigms, type systems, functional programming, monads, and Scheme/L3 — through a mix of theoretical questions and hands-on coding exercises in **TypeScript** and **L3 (a Scheme dialect)**.

I'm sharing this repo to showcase coursework relevant to functional programming, type systems, and language design — topics that come up often in software engineering interviews and day-to-day backend/full-stack work.

## Tech Stack

- **TypeScript** (strict mode)
- **Node.js**
- **Jest** for unit testing
- **Ramda** for functional-programming utilities
- **L3 / Scheme** for the language-implementation part

## Project Structure

```
.
├── src/
│   ├── part2/
│   │   └── part2.ts       # TypeScript & Functional Programming exercises
│   ├── part3/
│   │   └── find.ts        # Introduction to monads (Result<T>)
│   └── part4/
│       └── part4.l3       # List-processing procedures in L3 (Scheme)
├── test/                  # Jest test files
├── package.json
└── tsconfig.json
```

## What Each Part Covers

### Part 2 — TypeScript & Functional Programming
Three functions implemented strictly in a **functional style** — no loops, no mutation (`push`, `pop`, `sort`, `reverse`, etc. are disallowed), built using `map`, `filter`, `reduce`, and Ramda's `pipe`.

- **`countVowels(str: string): number`** — counts vowels in a string, case-insensitive.
- **`isPalindrome(str: string): boolean`** — checks whether a string is a palindrome, ignoring spaces, punctuation, and capitalization, without using the array `reverse` method.
- **`treeToSentence(tree: WordTree): string`** — recursively flattens a tree of words into a single sentence via pre-order traversal.

### Part 3 — A Gentle Introduction to Monads
Working with the `Result<T>` monad to convert exception-based (`throw`/`try`/`catch`) error handling into explicit, composable functional error handling.

- **`findResult`** — a generic, pure version of a "find first match" function that returns `Ok`/`Failure` instead of throwing.
- **`returnSquaredIfFoundEven_v2`** — composes `findResult` using only `bind` (monadic chaining).
- **`returnSquaredIfFoundEven_v3`** — same result, implemented using `either` instead of `bind`.

This part is a hands-on introduction to the `Result<T>` / `Optional<T>` monad pattern used throughout the course for building interpreters.

### Part 4 — Programming in L3 (Scheme)
List-processing procedures written in **L3**, a Scheme subset used in the course to study interpreter design:

- **`last-item`** — returns the last element of a list.
- **`remove-last-item`** — returns a list with its last element removed.
- **`rotate-nth`** — rotates a list `n` positions to the right.

Each procedure includes a full contract (signature, type, purpose, preconditions, and tests), following the course's documentation convention.

## Running the Project

```bash
npm install
npm test
```

Tests live in `test/*.test.ts` and run via Jest. L3 procedures (Part 4) can be tested using [DrRacket](https://racket-lang.org/) or any online Scheme interpreter.

## Notes

- `package.json` and `tsconfig.json` are provided by the course and left unmodified — the code is graded against the staff's own copies of these files, with `tsc` running in **strict mode**.
- All functions are exported so they can be imported by the automated test suite.

---
*Coursework for PPL252, submitted as Home Assignment 1.*
