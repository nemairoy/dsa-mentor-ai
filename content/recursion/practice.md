# Recursion — Practice

## Key idea

Pause before each step and predict the next state. Then compare it with the walkthrough.

An iterative loop can replace a linear chain of recursive calls by keeping the evolving state explicitly.

## Worked example

1. Sum down from 3 with total zero. <!--3d row *3 0-->
2. Update the total in place instead of suspending another call. <!--3d row *2 +3-->
3. Two more units join the total while the counter decreases. <!--3d row *1 +5-->
4. The counter reaches zero. The loop returns 6 using two variables. <!--3d row ~0 +6-->

## Python example

```python
n, total = 3, 0
while n:
    total += n
    n -= 1
print(total)  # 6
```

## Cost

O(n) time for either approach and O(1) extra space for the loop.

## Practice

- Repeat the Recursion Vs Iteration example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
