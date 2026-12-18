# Big Omega — Interview Questions

## Key idea

Explain your choice aloud. What condition makes each move safe, and when would it fail?

Writing every item imposes a lower bound even when computing each value is trivial.

## Worked example

1. Emit A. Two requested outputs remain. <!--3d row *A B C-->
2. Emit B. Each output action writes one item. <!--3d row +A *B C-->
3. Emit C. In this model n requested items always require at least n writes. <!--3d row +A +B +C-->

## Cost

Ω(n) time to output n items individually.

## Interview prompts

- What would you check before applying Examples?
- What changes if the input doubles?
- Which assumption would you test first?

## Practice

- Repeat the Examples example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
