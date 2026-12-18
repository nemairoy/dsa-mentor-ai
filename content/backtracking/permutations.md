# Backtracking — Permutations

## Key idea

A permutation uses every element once. Each level chooses the next unused element.

## Worked example

1. Arrange A and B. Either letter can come first. <!--3d tree *∅ A B AB · · BA-->
2. After A only B remains. Record AB and undo that choice. <!--3d tree ∅ *A B +AB · · BA-->
3. Start with B and append A. Both possible orderings are complete. <!--3d tree ∅ A *B +AB · · +BA-->

## Python example

```python
def orders(chars):
    if not chars:
        yield ""
    for i, ch in enumerate(chars):
        for rest in orders(chars[:i] + chars[i+1:]):
            yield ch + rest
print(list(orders("AB")))  # ['AB', 'BA']
```

## Cost

O(n·n!) time to copy every permutation and O(n) working space.

## Practice

- Repeat the Permutations example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
