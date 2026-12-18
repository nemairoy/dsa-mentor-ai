# Stack — Introduction

## Key idea

Trace the first move and identify the rule behind it.

A stack removes the most recently inserted item first.

## Worked example

1. Push A onto the empty stack. <!--3d stack *A-->
2. Push B above A. B is now accessible first. <!--3d stack A *B-->
3. Push C to cover B. <!--3d stack A B *C-->
4. Pop C. B becomes the top again. <!--3d stack A +B-->

## Python example

```python
stack = ["A", "B"]
stack.append("C")
print(stack.pop(), stack[-1])  # C B
```

## Cost

O(1) per linked-stack operation.

## What comes next

- Push — Push writes one item above the current top.
- Pop — Pop returns the current top and decreases the size. Check for an empty stack first.
- Peek — Peek reads the top without removing anything.
- Is Empty — An empty stack has size zero. The value zero itself is a valid element.
- Implementation Array — An array-backed stack tracks a boundary between live elements and free slots.
- Implementation Linked List — A linked stack stores its top at the head, so no tail scan is needed.
- Monotonic Stack — A decreasing stack keeps unresolved values until a larger value arrives.

## Practice

- Repeat the Lifo Model example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
