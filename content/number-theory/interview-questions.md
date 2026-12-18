# Number Theory — Interview Questions

## Key idea

Explain your choice aloud. What condition makes each move safe, and when would it fail?

A modular inverse exists exactly when the number and modulus are coprime.

## Worked example

1. Find x with 3x congruent to 1 modulo 7. <!--3d row *3 *7-->
2. Euclid gives 7 = 2 × 3 + 1, so 1 = 7 − 2 × 3. <!--3d row 7 3 *1-->
3. The coefficient −2 is 5 modulo 7. Check that 3 × 5 leaves remainder 1. <!--3d row 3 +5 7-->

## Python example

```python
print(pow(3, -1, 7))  # 5
```

## Cost

O(log m) arithmetic steps with extended Euclid.

## Interview prompts

- What would you check before applying Modular Inverse?
- What changes if the input doubles?
- Which assumption would you test first?

## Practice

- Repeat the Modular Inverse example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
