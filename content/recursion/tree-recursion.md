# Recursion — Tree recursion

## Key idea

Multiple recursive calls create a branching call tree. Identical subproblems may appear more than once.

## Reasoning

A branching recurrence creates several child calls from a single frame. Different branches may ask for the same result. Tree depth measures peak nesting, while the total node count measures overall call volume.

## Worked example

1. Expand F3 into F2 and F1. <!--3d tree *F3 F2 F1 F1 F0-->
2. F2 uses the base values 1 and 0, so it returns 1. <!--3d tree F3 *F2 F1 +F1 +F0-->
3. The other F1 returns 1 again. This work is repeated. <!--3d tree F3 +F2 *F1 +F1 +F0-->
4. Add both child results. F3 equals 2. <!--3d tree +F3 +F2 +F1 +F1 +F0-->

## Second example

### Count repeated calls

5. Draw the first split of the Fibonacci recursion. The right branch needs F(2). <!--3d tree *F4 F3 F2 F2 F1-->
6. Expanding F(3) creates another request for F(2). Equal arguments define the same subproblem. <!--3d tree F4 *F3 F2 *F2 *F1-->
7. Cache the first result and reuse it on the other branch. This removes repeated expansion without changing the sum. <!--3d tree F4 F3 +F2 +F2 F1-->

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

Draw the call tree for F(4). Count all calls and the number of distinct arguments separately.
