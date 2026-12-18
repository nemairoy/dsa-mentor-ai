# Stack — Practice

## Key idea

Pause before each step and predict the next state. Then compare it with the walkthrough.

A decreasing stack keeps unresolved values until a larger value arrives.

## Worked example

1. Read 5. No larger value has appeared yet. <!--3d stack *5-->
2. Two is smaller, so push it. <!--3d stack 5 *2-->
3. Read 4 and pop 2. Its next greater value is 4. <!--3d stack *5-->
4. Five is larger than 4, so keep it and push 4. <!--3d stack 5 *4-->
5. Six resolves both 4 and 5. Each value is pushed once and popped at most once. <!--3d stack +6-->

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

- Repeat the Monotonic Stack example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
