# Arrays — Traversal

## Key idea

Traversal visits every position once. Keep a running sum to avoid rereading the prefix.

## Reasoning

Before iteration i, the accumulator contains the sum of the first i items. Adding the current value makes that statement true for the next iteration. Starting at zero also handles an empty sequence.

## Worked example

1. Initialize the sum to zero and add 4. <!--3d row *4 8 2 5-->
2. Add 8 to the prefix sum of 4 to get 12. <!--3d row +4 *8 2 5-->
3. Add 2 to get 14. The final slot is still unread. <!--3d row +4 +8 *2 5-->
4. Add 5 to finish with 19 after four visits. <!--3d row +4 +8 +2 +5-->

## Second example

### A negative total

5. A negative first item brings the running sum below zero. <!--3d row *-8 3 -2-->
6. Three offsets part of the deficit. We still have one unread item. <!--3d row +-8 *3 -2-->
7. Including the final value decreases the sum again. Returning the total after the last visit handles mixed signs. <!--3d row +-8 +3 +-2-->

## Python example

```python
total = 0
for value in [4, 8, 2, 5]:
    total += value
print(total)  # 19
```

## Cost

O(n) time and O(1) extra space.

## Practice

Trace the running sum of [5, −7, 2]. Compare it with the empty sum.
