# Stack — Lifo Model

## Key idea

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

## Practice

- Repeat the Lifo Model example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
