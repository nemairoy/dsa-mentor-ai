# Backtracking — Permutations

## Key idea

A permutation uses every element once. Each level chooses the next unused element.

## Reasoning

A permutation uses every item once and treats different orders as distinct. Mark each chosen item as unavailable, then release it on return so sibling branches start with the same choices.

## Worked example

1. Arrange A and B. Either letter can come first. <!--3d tree *∅ A B AB · · BA-->
2. After A only B remains. Record AB and undo that choice. <!--3d tree ∅ *A B +AB · · BA-->
3. Start with B and append A. Both possible orderings are complete. <!--3d tree ∅ A *B +AB · · +BA-->

## Second example

### Fix the first position

4. Arrange A, B and C with A fixed in front. Only B and C remain to be ordered. <!--3d tree *A AB AC ABC · ACB ·-->
5. After choosing B, C is forced. Record ABC, then release both choices after A. <!--3d tree A *AB AC +ABC · ACB ·-->
6. Choosing C second forces B last. The fixed prefix leaves exactly two permutations. <!--3d tree +A AB *AC +ABC · +ACB ·-->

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

Enumerate the permutations of ABC whose first letter is B.
