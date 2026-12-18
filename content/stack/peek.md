# Stack — Peek

## Key idea

Peek reads the top without removing anything.

## Worked example

1. Check that the stack is nonempty. <!--3d stack 4 8 15-->
2. Read the final item at index 2. <!--3d stack 4 8 *15-->
3. Return 15. The stack still contains three items. <!--3d stack 4 8 +15-->

## Python example

```python
stack = [4, 8, 15]
print(stack[-1] if stack else None)  # 15
```

## Cost

O(1) time and space.

## Practice

- Repeat the Peek example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
