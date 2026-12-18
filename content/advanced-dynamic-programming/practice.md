# Advanced Dynamic Programming — Practice

## Key idea

Pause before each step and predict the next state. Then compare it with the walkthrough.

Digit DP tracks whether a prefix still equals the bound. A smaller prefix frees the next digit from that restriction.

## Worked example

1. Count integers from 00 through 25 with digit sum 5. The first digit cannot exceed 2. <!--3d row *2 5-->
2. Choosing 0 frees the second digit. Five completes 05. <!--3d row *0 +5-->
3. Choosing 1 also frees the next digit. Four completes 14. <!--3d row *1 +4-->
4. Choosing 2 keeps the prefix tight. Three is within the limit 5, so 23 is valid. The count is three. <!--3d row *2 +3-->

## Cost

O(d·10·s) time for d digits and s reachable states per position.

## Practice

- Repeat the Digit DP example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
