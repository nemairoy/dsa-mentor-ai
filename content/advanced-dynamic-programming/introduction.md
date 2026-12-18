# Advanced Dynamic Programming — Introduction

## Key idea

Trace the first move and identify the rule behind it.

A DP state must contain enough information to make the next choice without looking up the full history.

## Worked example

1. Define best[i] as the largest non-adjacent sum in the first i positions. <!--3d row *2 7 9-->
2. The first two prefix answers are 2 and 7. <!--3d row +2 *7 9-->
3. Taking 9 combines with the first prefix only. The result is max(7, 2 + 9) = 11. <!--3d row +2 ~7 +9-->

## Cost

O(n) time and O(n) space for a prefix table.

## What comes next

- Transition Design — A recurrence covers every legal final decision and combines it with a compatible earlier state.
- Space Optimization — If a recurrence uses only two preceding states, reuse two variables and discard older answers.
- DP On Trees — Tree DP computes each subtree result after all children. For an independent set, store separate take and skip scores.
- DP On Bitmasks — Use a bitmask to represent which jobs have been assigned. The number of set bits identifies the next worker.
- Digit DP — Digit DP tracks whether a prefix still equals the bound. A smaller prefix frees the next digit from that restriction.

## Practice

- Repeat the State Design example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
