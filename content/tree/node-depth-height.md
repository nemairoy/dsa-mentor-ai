# Tree Fundamentals — Node Depth Height

## Key idea

Depth counts edges from the root. Height counts edges on the longest downward path.

## Worked example

1. The root A has depth zero. <!--3d tree *A B C D E-->
2. B is one edge below A and one edge above its leaves. <!--3d tree A *B C D E-->
3. D has depth two and height zero. A has height two. <!--3d tree A B C +D +E-->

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

- Repeat the Node Depth Height example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
