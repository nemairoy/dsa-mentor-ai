# Introduction — Practice

## Key idea

Pause before each step and predict the next state. Then compare it with the walkthrough.

Complexity asks how work grows when the input gets larger.

## Worked example

1. Reading one known array index requires one access at each size. <!--3d bars *1 2 4-->
2. Reading every item takes two visits when the size is two. <!--3d bars 1 *2 4-->
3. At size four the scan needs four visits. Doubling input doubles the scan work. <!--3d bars 1 2 +4-->

## Cost

O(1) indexed read versus O(n) traversal.

## Practice

- Repeat the Complexity Preview example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
