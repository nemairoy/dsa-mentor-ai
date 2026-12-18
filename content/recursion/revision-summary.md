# Recursion — Revision Summary

## Key idea

Reconstruct the example from memory. Compare your final answer with the last step.

A base case returns a known answer before making another recursive call.

## Worked example

1. Count down from 2 toward zero. <!--3d stack *2-->
2. One still needs the answer for zero. <!--3d stack 2 *1-->
3. At zero return immediately. No negative call is created. <!--3d stack 2 1 +0-->

## Python example

```python
def countdown(n):
    if n == 0:
        return 0
    return countdown(n - 1)
print(countdown(2))  # 0
```

## Cost

O(1) time at the stopping condition.

## Review the chapter

- Each unfinished call keeps its arguments and return point on a stack.
- A base case returns a known answer before making another recursive call.
- A recursive case reduces the input and explains how to combine the smaller answer.
- Multiple recursive calls create a branching call tree. Identical subproblems may appear more than once.
- A tail call returns the next call directly. An accumulator holds the work already done.
- An iterative loop can replace a linear chain of recursive calls by keeping the evolving state explicitly.

## Practice

- Repeat the Base Case example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
