# Binary search trees — Search

## Key idea

Each comparison selects the only BST subtree that could contain the target.

## Reasoning

Each comparison either finds the key or selects the only child subtree where it could exist. Search cost follows the height. A balanced tree gives short paths, while a one-sided chain can require a full scan.

## Worked example

1. Search for 6. It is below 8, so move left. <!--3d tree *8 3 10 1 6-->
2. Six exceeds 3, so move right. <!--3d tree 8 *3 ~10 1 6-->
3. The key matches 6. Stop after three comparisons. <!--3d tree 8 3 ~10 ~1 +6-->

## Second example

### Search misses

4. Search in the left subtree because every right-side key exceeds the target. <!--3d tree *6 2 9 · 4-->
5. The target exceeds 2. Its right child 4 is the next possible match. <!--3d tree 6 *2 ~9 · 4-->
6. The only legal continuation is absent. Return a missing result without inspecting the other subtree. <!--3d tree 6 2 ~9 · *4-->

## Python example

```python
tree = {8: (3, 10), 3: (1, 6)}
node, target = 8, 6
while node is not None and node != target:
    left, right = tree.get(node, (None, None))
    node = left if target < node else right
print(node)  # 6
```

## Cost

O(h) time and O(1) iterative space.

## Practice

Insert 1, 2, 3 and 4 in order into a plain search tree. Count probes when searching for 4.
