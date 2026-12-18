# Algorithm Analysis — Operation Counting

## Key idea

Counting one repeatable operation gives a machine-independent measure of work.

## Worked example

1. Count comparisons during a search for 7. The first comparison fails. <!--3d row *4 2 7-->
2. The second comparison also fails. <!--3d row ~4 *2 7-->
3. The third succeeds. A missing key would require all three comparisons as well. <!--3d row ~4 ~2 +7-->

## Cost

O(n) time and O(1) extra space.

## Practice

- Repeat the Operation Counting example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
