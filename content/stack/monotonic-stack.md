# Stacks — Monotonic Stack

## Key idea

A decreasing stack keeps unresolved values until a larger value arrives.

## Reasoning

Keep unresolved indices in a stack whose values decrease or stay equal from bottom to top. A strictly larger arrival resolves every smaller top it removes. Each index enters and leaves at most once, bounding total work by a linear scan.

## Worked example

1. Read 5. No larger value has appeared yet. <!--3d stack *5-->
2. Two is smaller, so push it. <!--3d stack 5 *2-->
3. Read 4 and pop 2. Its next greater value is 4. <!--3d stack *5-->
4. Five is larger than 4, so keep it and push 4. <!--3d stack 5 *4-->
5. Six resolves both 4 and 5. Each value is pushed once and popped at most once. <!--3d stack +6-->

## Second example

### Equal heights

6. Label two equal heights by arrival order. The first 3 is waiting for a strictly larger value. <!--3d stack *3a-->
7. The second 3 fails the strict test. Keep both entries on the pending stack. <!--3d stack 3a *3b-->
8. Five is larger than the top value. Pop the newer 3 first. <!--3d stack 3a *3b *5-->
9. The older 3 is also smaller. Remove it and push 5 as the only unresolved height. <!--3d stack *3a *5-->

## Python example

```python
pending, greater = [], {}
for value in [5, 2, 4, 6]:
    while pending and pending[-1] < value:
        greater[pending.pop()] = value
    pending.append(value)
print(greater)  # {2: 4, 4: 6, 5: 6}
```

## Cost

O(n) total time and O(n) space.

## Practice

Find the next strictly greater value for every position of [2, 2, 5, 1, 3]. Mark unresolved indices.
