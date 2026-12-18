# Competitive Programming — Introduction

## Key idea

Trace the first move and identify the rule behind it.

Read the specified number of tokens and print only the required result.

## Worked example

1. The first token says there are three data values. <!--3d row *3 4 1 7-->
2. Read the next three tokens, excluding the length from the sum. <!--3d row ~3 *4 *1 *7-->
3. Print 12 on its own line. Extra prompts can invalidate judge output. <!--3d row +12-->

## Cost

O(n) time to read n values.

## What comes next

- Constraints Analysis — Estimate work at the largest allowed input before selecting an algorithm.
- Common Patterns — Pick a pattern by identifying which work the queries repeat.
- Debugging Strategy — Reduce a failing test to the smallest example and check the first incorrect state.
- Contest Template — Separate parsing, solving and output so each part can be tested independently.
- Practice Plan — Target a specific weakness and retest it later without the solution visible.

## Practice

- Repeat the Input Output example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
