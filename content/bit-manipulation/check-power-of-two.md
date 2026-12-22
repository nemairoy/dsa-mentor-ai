# Bit manipulation — Powers of two

## Key idea

A positive power of two contains exactly one set bit.

## Reasoning

A positive power of two has exactly one set bit. Subtracting one flips that bit and fills lower positions with ones. Taking AND with the original therefore gives zero. Check positivity first to exclude zero itself.

## Worked example

1. Eight is binary 1000. <!--3d row *1 0 0 0-->
2. Subtracting one gives 0111. <!--3d row 0 *1 *1 *1-->
3. AND the two values. The result is zero, confirming a power of two. Check positivity first. <!--3d row +0 +0 +0 +0-->

## Second example

### Two set bits

4. A positive power of two has only one set bit. Twelve has two candidates to check. <!--3d row *1 1 0 0-->
5. Subtracting one flips the lowest set bit and every lower zero. The highest bit stays set. <!--3d row 1 *0 *1 *1-->
6. The result remains nonzero. Clearing the lowest set bit left another one, so twelve fails the test. <!--3d row *1 ~0 ~0 ~0-->

## Python example

```python
def power_of_two(n):
    return n > 0 and (n & (n - 1)) == 0
print(power_of_two(8))  # True
```

## Cost

O(1) for a fixed-width word.

## Practice

Compare 16 and 18 using n AND (n − 1). Which set bit survives for 18?
