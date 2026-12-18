# Searching — Linear Search

## Key idea

Linear search checks positions in order, so the first match is also the smallest matching index.

## Worked example

1. Look for 9. Compare it with 7 at index zero. <!--3d row *7 3 9 5-->
2. Three differs from 9. Only the checked positions can be excluded. <!--3d row ~7 *3 9 5-->
3. Return 2 when 9 matches. If the scan exhausted the array, the result would be −1. <!--3d row ~7 ~3 +9 5-->

## Python example

```python
def linear_search(items, target):
    for index, value in enumerate(items):
        if value == target:
            return index
    return -1
print(linear_search([7, 3, 9, 5], 9))  # 2
```

## Cost

O(n) time and O(1) extra space.

## Practice

- Repeat the Linear Search example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
