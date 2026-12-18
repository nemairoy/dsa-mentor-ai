# Introduction — Pseudocode

## Key idea

Pseudocode describes a computation without the syntax of a particular language.

## Worked example

1. Write “set total to zero” so the starting state is clear. <!--3d chain *init scan emit-->
2. Write “for each value, add it to total”. On [2, 3] the total changes from 0 to 2 to 5. <!--3d chain +init *scan emit-->
3. Return the total after the loop. Returning inside the loop would give only 2. <!--3d chain +init +scan +emit-->

## Cost

O(n) time for n input values.

## Practice

- Repeat the Pseudocode example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
