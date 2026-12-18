# Big Theta — Practice

## Key idea

Pause before each step and predict the next state. Then compare it with the walkthrough.

Name the cost function first. Use Theta when you can justify both sides for that same function.

## Worked example

1. Searching for 3 takes one comparison. This shows the best case. <!--3d row *3 8 5-->
2. Searching for 5 requires all three checks. This witnesses a linear worst-case lower bound. <!--3d row ~3 ~8 *5-->
3. No search checks more than n positions. The worst-case function therefore grows as Θ(n). <!--3d row +3 +8 +5-->

## Cost

Θ(n) for the worst-case cost of linear search.

## Practice

- Repeat the Choosing Notation example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
