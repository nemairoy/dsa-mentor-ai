# Tree Fundamentals — Interview Questions

## Key idea

Explain your choice aloud. What condition makes each move safe, and when would it fail?

A binary tree distinguishes left and right child positions and allows either to be empty.

## Worked example

1. Root 8 has two children. <!--3d tree *8 3 10 1 ·-->
2. Node 3 has a left child and an empty right slot. <!--3d tree 8 *3 10 1 ·-->
3. Both 1 and 10 are leaves. A binary tree need not be full. <!--3d tree 8 3 +10 +1 ·-->

## Cost

O(n) time to inspect n nodes.

## Interview prompts

- What would you check before applying Binary Tree?
- What changes if the input doubles?
- Which assumption would you test first?

## Practice

- Repeat the Binary Tree example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
