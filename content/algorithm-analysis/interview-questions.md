# Algorithm Analysis — Interview Questions

## Key idea

Explain your choice aloud. What condition makes each move safe, and when would it fail?

Asymptotic notation describes how a cost grows beyond a threshold. Constants can change the measured time without changing the growth class.

## Worked example

1. For n = 1 the expression 3n + 2 gives 5 operations. <!--3d bars *1 2 4-->
2. For n = 2 the cost is 8. The fixed overhead stays at 2. <!--3d bars 1 *2 4-->
3. For n = 4 the cost is 14. For every n ≥ 1, 3n ≤ 3n + 2 ≤ 5n, proving linear growth. <!--3d bars 1 2 +4-->

## Cost

Θ(n) growth for 3n + 2 operations.

## Interview prompts

- What would you check before applying Asymptotic Notation?
- What changes if the input doubles?
- Which assumption would you test first?

## Practice

- Repeat the Asymptotic Notation example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
