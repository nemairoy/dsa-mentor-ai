# Big O — Common Classes

## Key idea

Growth classes predict how costs diverge as inputs increase.

## Worked example

1. At size 8, constant, log₂, linear and square functions yield 1, 3, 8 and 64. <!--3d row *1 3 8 64-->
2. At size 16 the log increases by one while the linear value doubles. <!--3d row 1 *4 *16 256-->
3. The square quadruples. This comparison concerns growth, not measured seconds. <!--3d row 1 4 16 +256-->

## Cost

O(1), O(log n), O(n) and O(n²) example bounds.

## Practice

- Repeat the Common Classes example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
