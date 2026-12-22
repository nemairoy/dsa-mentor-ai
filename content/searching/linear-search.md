# Searching — Linear Search

## Key idea

Linear search checks positions in order, so the first match is also the smallest matching index.

## Reasoning

A first-match search rules out exactly the positions already checked. When equality succeeds, all earlier positions have failed. If the loop ends normally, every position failed and the missing sentinel is safe.

## Worked example

1. Look for 9. Compare it with 7 at index zero. <!--3d row *7 3 9 5-->
2. Three differs from 9. Only the checked positions can be excluded. <!--3d row ~7 *3 9 5-->
3. Return 2 when 9 matches. If the scan exhausted the array, the result would be −1. <!--3d row ~7 ~3 +9 5-->

## Second example

### A later duplicate

4. Start at index 0. The list has no ordering guarantee, so advance one position. <!--3d row *4 2 2-->
5. The first equal value satisfies the request for the earliest matching position. <!--3d row ~4 *2 2-->
6. Every unread index is larger than 1. A later copy can never improve the earliest match. <!--3d row ~4 +2 ~2-->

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

Return the first index of 7 in [2, 7, 7], then count the checks for an absent 8.
