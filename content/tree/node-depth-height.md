# Tree fundamentals — Node Depth Height

## Key idea

Depth counts edges from the root. Height counts edges on the longest downward path.

## Reasoning

Depth measures edges upward to the root. Height measures the longest downward path to a leaf. The root has depth zero, and a leaf has height zero even when it is far from the root.

## Worked example

1. The root A has depth zero. <!--3d tree *A B C D E-->
2. B is one edge below A and one edge above its leaves. <!--3d tree A *B C D E-->
3. D has depth two and height zero. A has height two. <!--3d tree A B C +D +E-->

## Second example

### Uneven branches

4. The left branch reaches D in two edges. Height uses the longer of the two downward paths. <!--3d tree *A B C D ·-->
5. C is just one edge from the root. It has no descendants, so its height is zero. <!--3d tree A B *C D ·-->
6. D sits one level deeper than C. Leaves share height zero even when their depths differ. <!--3d tree A B +C *D ·-->

## Python example

```python
children = {"A": ["B", "C"], "B": ["D", "E"]}
def height(node):
    return 1 + max((height(c) for c in children.get(node, [])), default=-1)
print(height("A"))  # 2
```

## Cost

O(n) time and O(h) recursive space to compute height.

## Practice

Build two leaves of different depths and compare both their depths and their heights.
