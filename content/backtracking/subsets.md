# Backtracking — Subsets

## Key idea

Each input element has two possible decisions, include it or leave it out.

## Reasoning

Each distinct input item creates a decision to include or exclude it. Every path through those decisions describes a single subset. For n items this gives 2ⁿ paths, including the one that chooses nothing.

## Worked example

1. Enumerate subsets of A and B. First decide whether to include A. <!--3d tree *∅ skip take ∅ B A AB-->
2. Without A, excluding or including B produces the empty set and {B}. <!--3d tree ∅ *skip take +∅ +B-->
3. With A, the same two decisions produce {A} and {A, B}. There are four subsets. <!--3d tree ∅ +skip *take +∅ +B +A +AB-->

## Second example

### Keep exactly one item

4. Consider subsets of A and B containing exactly one item. A leaf is accepted only if its size matches. <!--3d tree *∅ skip A ∅ B A AB-->
5. If A is skipped, including B is the only way to meet the size requirement. <!--3d tree ∅ *skip A ~∅ +B A AB-->
6. Choosing A fills the quota. Skip B to keep the size at one. There are two valid results. <!--3d tree ∅ skip *A ~∅ +B +A ~AB-->

## Python example

```python
def subsets(text, path=""):
    if not text:
        yield path
        return
    yield from subsets(text[1:], path)
    yield from subsets(text[1:], path + text[0])
print(list(subsets("AB")))  # ['', 'B', 'A', 'AB']
```

## Cost

O(n·2ⁿ) time to copy every subset and O(n) recursion space.

## Practice

Enumerate all subsets of three distinct letters. Count how many contain exactly two letters.
