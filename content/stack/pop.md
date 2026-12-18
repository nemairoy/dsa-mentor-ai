# Stack — Pop

## Key idea

Pop returns the current top and decreases the size. Check for an empty stack first.

## Worked example

1. Verify that the stack has three items. <!--3d stack 10 20 *30-->
2. Save 30 as the return value before removing it. <!--3d stack 10 20 +30-->
3. Remove the final slot. The caller receives 30 and the new top is 20. <!--3d stack 10 +20-->

## Python example

```python
class Stack:
    def __init__(self):
        self.items = []

    def pop(self):
        if not self.items:
            raise IndexError("pop from empty stack")
        return self.items.pop()

stack = Stack()
stack.items = [10, 20, 30]
print(stack.pop())  # 30
```

## Cost

O(1) amortized time.

## Practice

- Repeat the Pop example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
