# Stack — Revision Summary

## Key idea

Reconstruct the example from memory. Compare your final answer with the last step.

Push writes one item above the current top.

## Worked example

1. Start with 10 at the top. <!--3d stack *10-->
2. Append 20 above 10. The size becomes two. <!--3d stack 10 *20-->
3. Append 30. A peek now reads 30. <!--3d stack 10 20 +30-->

## Python example

```python
class Stack:
    def __init__(self):
        self.items = []

    def push(self, value):
        self.items.append(value)

stack = Stack()
stack.push(10)
stack.push(20)
stack.push(30)
print(stack.items)  # [10, 20, 30]
```

## Cost

O(1) amortized time for a dynamic array.

## Review the chapter

- A stack removes the most recently inserted item first.
- Push writes one item above the current top.
- Pop returns the current top and decreases the size. Check for an empty stack first.
- Peek reads the top without removing anything.
- An empty stack has size zero. The value zero itself is a valid element.
- An array-backed stack tracks a boundary between live elements and free slots.
- A linked stack stores its top at the head, so no tail scan is needed.
- A decreasing stack keeps unresolved values until a larger value arrives.

## Practice

- Repeat the Push example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
