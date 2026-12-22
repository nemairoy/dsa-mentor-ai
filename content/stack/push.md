# Stacks — Push

## Key idea

Push writes one item above the current top.

## Reasoning

The next free array slot is indexed by the current size. Store the incoming item there and increment the size. A fixed-capacity stack must check for room before the write.

## Worked example

1. Start with 10 at the top. <!--3d stack *10-->
2. Append 20 above 10. The size becomes two. <!--3d stack 10 *20-->
3. Append 30. A peek now reads 30. <!--3d stack 10 20 +30-->

## Second example

### Push onto an empty stack

4. No item is available to read. The first free position is index 0. <!--3d stack *·-->
5. Push zero as ordinary data. Its numeric value does not determine whether the stack is empty. <!--3d stack *0-->
6. After a second push, 5 sits above 0. The earlier item remains available under the top. <!--3d stack +0 *5-->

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

A capacity-three stack already holds 2 and 6. Trace two more pushes and identify the first one that cannot fit.
