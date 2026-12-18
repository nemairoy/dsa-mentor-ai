# Advanced Dynamic Programming — DP On Trees

## Key idea

Tree DP computes each subtree result after all children. For an independent set, store separate take and skip scores.

## Worked example

1. Choose nodes of maximum weight without selecting a parent and child together. <!--3d tree *4 2 3 5 1-->
2. Each leaf can be taken for its weight or skipped for zero. <!--3d tree 4 2 *3 *5 *1-->
3. At 2, taking scores 2 and skipping scores 5 + 1 = 6. <!--3d tree 4 *2 3 +5 +1-->
4. Taking root 4 gives 4 + 6 = 10. Skipping gives 6 + 3 = 9. Choose 10. <!--3d tree +4 ~2 ~3 +5 +1-->

## Cost

O(n) time and O(n) storage.

## Practice

- Repeat the DP On Trees example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
