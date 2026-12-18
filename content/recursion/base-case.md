# Recursion — Base Case

## Key idea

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

## Practice

- Repeat the Base Case example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
