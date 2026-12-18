# Mathematics — Practice

## Key idea

Pause before each step and predict the next state. Then compare it with the walkthrough.

Binary exponentiation squares the base while halving the exponent. An odd exponent contributes one factor to the result.

## Worked example

1. Compute 3 to the fifth power. Track base, exponent and result in that order. <!--3d row *3 *5 1-->
2. Five is odd, so multiply the result by 3. Square the base and halve the exponent, rounding down. <!--3d row 9 *2 +3-->
3. Two is even. Square 9 to get 81 and halve 2 to get 1. <!--3d row 81 *1 3-->
4. Multiply 3 by 81 for the final set bit. The answer is 243. <!--3d row 81 0 +243-->

## Python example

```python
base, exponent, result = 3, 5, 1
while exponent:
    if exponent & 1:
        result *= base
    base *= base
    exponent //= 2
print(result)  # 243
```

## Cost

O(log e) multiplications and O(1) working variables.

## Practice

- Repeat the Fast Exponentiation example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
