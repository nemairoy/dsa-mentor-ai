# Big Omega — Examples

## Key idea

Writing every item imposes a lower bound even when computing each value is trivial.

## Worked example

1. Emit A. Two requested outputs remain. <!--3d row *A B C-->
2. Emit B. Each output action writes one item. <!--3d row +A *B C-->
3. Emit C. In this model n requested items always require at least n writes. <!--3d row +A +B +C-->

## Cost

Ω(n) time to output n items individually.

## Practice

- Repeat the Examples example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
