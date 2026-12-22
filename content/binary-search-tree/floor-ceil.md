# Binary search trees — Floor and ceiling

## Key idea

Floor is the largest key at most the target. Ceiling is the smallest key at least the target.

## Reasoning

Keep the best known key on each side of the query. A smaller current key can improve the floor before going right, while a larger key can improve the ceiling before going left. Equality settles both bounds at once.

## Worked example

1. For target 7, save 8 as a possible ceiling and move left. <!--3d tree *8 3 10 1 6-->
2. Save 3 as a possible floor and move right. <!--3d tree 8 *3 10 1 6-->
3. Six improves the floor. Its right child is empty, so the bounds are 6 and 8. <!--3d tree +8 3 10 1 +6-->

## Second example

### Missing ceiling

4. The target exceeds 5. Save this floor candidate before moving into the right subtree. <!--3d tree *5 2 8-->
5. Eight is closer to ten from below. The next right link is empty. <!--3d tree 5 ~2 *8-->
6. Every key is smaller than ten. Return a missing ceiling instead of inventing an upper neighbor. <!--3d tree 5 ~2 +8-->

## Cost

O(h) time and O(1) extra space.

## Practice

For stored keys 4, 9 and 12, find both bounds of 2, 9 and 11.
