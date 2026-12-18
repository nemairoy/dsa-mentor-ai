# Interview Preparation — Introduction

## Key idea

Trace the first move and identify the rule behind it.

Ask what the output means before choosing an algorithm, especially when several answers are possible.

## Worked example

1. Two positions contain 5. Clarify whether to return any match, the first match or all matches. <!--3d row *5 2 *5-->
2. Suppose the interviewer requires the first index. Later matches cannot improve it. <!--3d row *5 2 ~5-->
3. Return 0 and agree on −1 for a missing target. <!--3d row +0-->

## Cost

O(n) time for a first-match scan.

## What comes next

- Brute Force To Optimal — Improve a brute-force pair search by storing information from earlier elements.
- Communication — Describe what remains true after each iteration so the reasoning can be checked aloud.
- Dry Run — A dry run records the input and variables after each operation to expose the first incorrect update.
- Edge Cases — Choose tests that force different branches, especially boundaries and repeated values.
- Mock Interview Flow — A mock interview should connect the contract, reasoning and tests to one concrete solution.

## Practice

- Repeat the Problem Clarification example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
