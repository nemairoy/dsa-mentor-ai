# Tree fundamentals — Terminology

## Key idea

A tree links a root to subtrees. Each non-root node has exactly one parent.

## Reasoning

A rooted tree gives every node except the root exactly one parent. Following parent links leads to the root. A leaf has no children, and each node together with all its descendants forms a subtree.

## Worked example

1. A is the root because it has no parent. <!--3d tree *A B C D E-->
2. B is a child of A and parent of D and E. <!--3d tree A *B C D E-->
3. C, D and E have no children. These are the leaves. <!--3d tree A B +C +D +E-->

## Second example

### A new root

4. Start with P above Q and R. A root is defined by its missing parent, regardless of its label. <!--3d tree *P Q R-->
5. Place a new node X above P. P is now both a child of X and a parent of Q and R. <!--3d tree *X P · Q R-->
6. The root changes but the leaves keep their roles. Neither Q nor R gained children. <!--3d tree +X P · +Q +R-->

## Cost

O(n) time to visit all n nodes.

## Practice

Draw a root A with children B and C and give B one child D. Label every leaf and the subtree at B.
