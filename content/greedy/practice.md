# Greedy — Practice

## Key idea

Pause before each step and predict the next state. Then compare it with the walkthrough.

An exchange argument replaces the first decision of an optimal solution with a greedy choice while preserving feasibility.

## Worked example

1. Suppose an optimal schedule begins with [1, 4). <!--3d row *1–4 4–6 6–8-->
2. Exchange it for the earlier finish [2, 3). Every later start still fits. <!--3d row *2–3 4–6 6–8-->
3. The schedule keeps its size. Repeat the same argument on the remaining activities. <!--3d row +2–3 +4–6 +6–8-->

## Cost

O(n) time to check a sorted interval schedule.

## Practice

- Repeat the Proof Strategy example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
