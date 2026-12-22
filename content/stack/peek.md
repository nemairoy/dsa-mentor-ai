# Stacks — Peek

## Key idea

Peek reads the top without removing anything.

## Reasoning

Peek and pop inspect the same position. Only pop shortens the stack. A peek still needs a nonempty check because an empty stack has no top element.

## Worked example

1. Check that the stack is nonempty. <!--3d stack 4 8 15-->
2. Read the final item at index 2. <!--3d stack 4 8 *15-->
3. Return 15. The stack still contains three items. <!--3d stack 4 8 +15-->

## Second example

### Peek twice

4. A peek observes the item that would leave on the next pop. <!--3d stack 2 *7-->
5. No index changed after the first read, so the same value is still available. <!--3d stack 2 +7-->
6. Removing 7 finally changes the stack. A subsequent peek sees 2. <!--3d stack +2-->

## Python example

```python
stack = [4, 8, 15]
print(stack[-1] if stack else None)  # 15
```

## Cost

O(1) time and space.

## Practice

Predict the results of peek, peek, pop and peek on [1, 4] with 4 on top.
