# Trie — Delete Word

## Key idea

Deleting a word clears its terminal flag and removes only unused branches.

## Worked example

1. Words car and cat share the path ca. <!--3d tree *c a · r t-->
2. Below c, clear the terminal flag of r. It has no descendants. <!--3d tree c a · *r t-->
3. Remove only r. Keep the shared prefix because cat still depends on it. <!--3d tree +c +a · · +t-->

## Cost

O(L) time.

## Practice

- Repeat the Delete Word example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
