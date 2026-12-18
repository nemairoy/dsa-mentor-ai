# Binary Tree — Introduction

## Key idea

Trace the first move and identify the rule behind it.

A binary node stores a value and separate left and right references.

## Worked example

1. Read the root value 8. <!--3d tree *8 3 10-->
2. Following left reaches 3. <!--3d tree 8 *3 10-->
3. Following right from the root reaches 10. Both leaves have empty child references. <!--3d tree 8 3 +10-->

## Cost

O(1) child access.

## What comes next

- Preorder — Preorder processes the root, then the left subtree, then the right subtree.
- Inorder — Inorder processes the left subtree, then the node, then the right subtree.
- Postorder — Postorder finishes both child subtrees before processing their parent.
- Level Order — Level order uses a queue with left children inserted before right children.
- Height Diameter — Height follows one downward path. Diameter is the longest path between any pair of nodes, measured here in edges.
- Lowest Common Ancestor — The lowest common ancestor is the deepest node containing both targets in its subtree, including itself.

## Practice

- Repeat the Node Structure example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
