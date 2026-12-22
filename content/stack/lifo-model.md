# Stacks — Last in, first out (LIFO)

## Key idea

A stack removes the most recently inserted item first.

## Reasoning

A stack exposes one end. Every new item covers the previous top, so removals reverse the order of unmatched pushes. This mirrors nested work such as function calls and undo histories.

## Worked example

1. Push A onto the empty stack. <!--3d stack *A-->
2. Push B above A. B is now accessible first. <!--3d stack A *B-->
3. Push C to cover B. <!--3d stack A B *C-->
4. Pop C. B becomes the top again. <!--3d stack A +B-->

## Second example

### Undo two edits

5. A text editor pushes the first edit onto its undo history. <!--3d stack *type-->
6. The paste happened most recently, so its inverse must run first. <!--3d stack type *paste-->
7. Removing the paste exposes the older typing action. The next undo will reverse that action. <!--3d stack +type-->

## Python example

```python
stack = ["A", "B"]
stack.append("C")
print(stack.pop(), stack[-1])  # C B
```

## Cost

O(1) per linked-stack operation.

## Practice

Push A and B, pop once, then push C. Predict both remaining pops.
