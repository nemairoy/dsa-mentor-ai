# Recursion — Interview Questions

## Key idea

Explain your choice aloud. What condition makes each move safe, and when would it fail?

A tail call returns the next call directly. An accumulator holds the work already done.

## Worked example

1. Start factorial with n = 3 and accumulator = 1. <!--3d row *3 1-->
2. Multiply the accumulator by 3 and decrease n. <!--3d row *2 +3-->
3. Multiply by 2 and pass 6 forward. <!--3d row *1 +6-->
4. Return 6. Python still retains the preceding call frames. <!--3d row ~1 +6-->

## Python example

```python
def factorial(n, acc=1):
    if n <= 1:
        return acc
    return factorial(n - 1, n * acc)
print(factorial(3))  # 6
```

## Cost

O(n) time and O(n) stack space in Python.

## Interview prompts

- What would you check before applying Tail Recursion?
- What changes if the input doubles?
- Which assumption would you test first?

## Practice

- Repeat the Tail Recursion example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
