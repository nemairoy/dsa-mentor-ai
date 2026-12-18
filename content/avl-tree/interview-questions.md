# AVL Tree — Interview Questions

## Key idea

Explain your choice aloud. What condition makes each move safe, and when would it fail?

Insert as in a BST, update heights on the return path and repair the first unbalanced ancestor.

## Worked example

1. Start with root 1 and right child 2. <!--3d tree 1 · *2-->
2. Insert 3 to the right of 2. The balance of 1 becomes −2. <!--3d tree 1 · *2 · · · +3-->
3. Rotate left at 1. Both leaves now have equal height. <!--3d tree +2 +1 +3-->

## Cost

O(log n) time.

## Interview prompts

- What would you check before applying Insertion?
- What changes if the input doubles?
- Which assumption would you test first?

## Practice

- Repeat the Insertion example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
