# Stack — Push

## Key idea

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

## Practice

- Repeat the Push example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
