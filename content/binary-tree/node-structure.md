# Binary Tree — Node Structure

## Key idea

A binary node stores a value and separate left and right references.

## Worked example

1. Read the root value 8. <!--3d tree *8 3 10-->
2. Following left reaches 3. <!--3d tree 8 *3 10-->
3. Following right from the root reaches 10. Both leaves have empty child references. <!--3d tree 8 3 +10-->

## Cost

O(1) child access.

## Practice

- Repeat the Node Structure example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
