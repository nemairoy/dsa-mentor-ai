# Segment Tree — Point Update

## Key idea

Changing one value affects only its leaf and ancestors.

## Worked example

1. Change index 1 from 1 to 4. <!--3d tree 11 3 8 2 *1 5 3-->
2. Recompute the left parent as 2 + 4 = 6. <!--3d tree 11 *6 8 2 +4 5 3-->
3. The root becomes 6 + 8 = 14. The right subtree stays intact. <!--3d tree +14 +6 8 2 4 5 3-->

## Cost

O(log n) time.

## Practice

- Repeat the Point Update example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
