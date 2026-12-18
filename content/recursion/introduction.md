# Recursion — Introduction

## Key idea

Trace the first move and identify the rule behind it.

Each unfinished call keeps its arguments and return point on a stack.

## Worked example

1. To compute factorial of 3, suspend the multiplication by 3. <!--3d stack *f3-->
2. Factorial of 2 waits for factorial of 1. <!--3d stack f3 *f2-->
3. The base case returns 1. <!--3d stack f3 f2 *f1-->
4. Resume the middle call and compute 2 × 1. <!--3d stack f3 +2-->
5. Resume the first call and compute 3 × 2. <!--3d stack +6-->

## Python example

```python
def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)
print(factorial(3))  # 6
```

## Cost

O(n) call frames for depth n.

## What comes next

- Base Case — A base case returns a known answer before making another recursive call.
- Recursive Case — A recursive case reduces the input and explains how to combine the smaller answer.
- Tree Recursion — Multiple recursive calls create a branching call tree. Identical subproblems may appear more than once.
- Tail Recursion — A tail call returns the next call directly. An accumulator holds the work already done.
- Recursion Vs Iteration — An iterative loop can replace a linear chain of recursive calls by keeping the evolving state explicitly.

## Practice

- Repeat the Call Stack example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
