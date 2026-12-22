# Greedy algorithms — Proof Strategy

## Key idea

An exchange argument replaces the first decision of an optimal solution with a greedy choice while preserving feasibility.

## Reasoning

Start with any optimal schedule. Replace its first choice with the greedy choice and show that the remaining schedule is still feasible and just as good. Repeat on the smaller problem left after this choice.

## Worked example

1. Suppose an optimal schedule begins with [1, 4). <!--3d row *1–4 4–6 6–8-->
2. Exchange it for the earlier finish [2, 3). Every later start still fits. <!--3d row *2–3 4–6 6–8-->
3. The schedule keeps its size. Repeat the same argument on the remaining activities. <!--3d row +2–3 +4–6 +6–8-->

## Second example

### Exchange on a tie

4. Two competing intervals finish together. Suppose an optimum uses the one starting at zero. <!--3d row *0–3 1–3 3–6-->
5. Replace it with the interval starting at one. Every remaining activity still starts after the same boundary. <!--3d row ~0–3 *1–3 3–6-->
6. The later activity remains feasible. This tie changes the selected set without reducing its size. <!--3d row ~0–3 +1–3 +3–6-->

## Cost

O(n) time to check a sorted interval schedule.

## Practice

Exchange [0, 4) for [1, 3) in a schedule followed by [4, 6). Explain which properties survive.
