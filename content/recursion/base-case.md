# Recursion — Base Case

## Key idea

A base case returns a known answer before making another recursive call.

## Reasoning

A stopping rule must be reachable from every valid starting state. Check the smallest inputs and consider whether a recursive step can jump over the boundary. The value returned at that boundary anchors all later combinations.

## Worked example

1. Count down from 2 toward zero. <!--3d stack *2-->
2. One still needs the answer for zero. <!--3d stack 2 *1-->
3. At zero return immediately. No negative call is created. <!--3d stack 2 1 +0-->

## Second example

### A skipped zero

4. A recursive countdown subtracts two each time. Test a positive odd start against a stop rule of n equal to zero. <!--3d stack *3-->
5. From 1 the next call skips right over 0. An equality-only test would never catch this input. <!--3d stack 3 *1-->
6. Use a nonpositive base case for this countdown. Negative arguments now stop before recursing again. <!--3d stack 3 1 +-1-->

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

## Practice

Trace a countdown by three from 5. Compare stopping at exactly zero with stopping at or below zero.
