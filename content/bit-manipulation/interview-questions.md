# Bit Manipulation — Interview Questions

## Key idea

Explain your choice aloud. What condition makes each move safe, and when would it fail?

A positive power of two contains exactly one set bit.

## Worked example

1. Eight is binary 1000. <!--3d row *1 0 0 0-->
2. Subtracting one gives 0111. <!--3d row 0 *1 *1 *1-->
3. AND the two values. The result is zero, confirming a power of two. Check positivity first. <!--3d row +0 +0 +0 +0-->

## Python example

```python
def power_of_two(n):
    return n > 0 and (n & (n - 1)) == 0
print(power_of_two(8))  # True
```

## Cost

O(1) for a fixed-width word.

## Interview prompts

- What would you check before applying Check Power Of Two?
- What changes if the input doubles?
- Which assumption would you test first?

## Practice

- Repeat the Check Power Of Two example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
