# Stacks — Pop

## Key idea

Pop returns the current top and decreases the size. Check for an empty stack first.

## Reasoning

For a nonempty stack, the last active index is size minus one. Capture its value before shrinking the active range. A guarded pop keeps the size from becoming negative.

## Worked example

1. Verify that the stack has three items. <!--3d stack 10 20 *30-->
2. Save 30 as the return value before removing it. <!--3d stack 10 20 +30-->
3. Remove the final slot. The caller receives 30 and the new top is 20. <!--3d stack 10 +20-->

## Second example

### Avoid underflow

4. Store the top value 8 before shrinking a one-element stack. <!--3d stack *8-->
5. Removing the final item leaves no valid top index. <!--3d stack ~·-->
6. Reject a second removal before trying to index the empty buffer. Zero and an absent value must remain distinguishable. <!--3d stack *·-->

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

Pop twice from a singleton stack containing 0. Distinguish the returned value from the empty-stack error.
