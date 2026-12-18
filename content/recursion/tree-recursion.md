# Recursion — Tree Recursion

## Key idea

Multiple recursive calls create a branching call tree. Identical subproblems may appear more than once.

## Worked example

1. Expand F3 into F2 and F1. <!--3d tree *F3 F2 F1 F1 F0-->
2. F2 uses the base values 1 and 0, so it returns 1. <!--3d tree F3 *F2 F1 +F1 +F0-->
3. The other F1 returns 1 again. This work is repeated. <!--3d tree F3 +F2 *F1 +F1 +F0-->
4. Add both child results. F3 equals 2. <!--3d tree +F3 +F2 +F1 +F1 +F0-->

## Python example

```python
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)
print(fib(3))  # 2
```

## Cost

O(2ⁿ) upper bound on time and O(n) stack space for naive Fibonacci.

## Practice

- Repeat the Tree Recursion example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
