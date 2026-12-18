# Hashing — Practice

## Key idea

Pause before each step and predict the next state. Then compare it with the walkthrough.

A set represents membership. Checking before insertion detects the first repeated item.

## Worked example

1. Insert 4 into the empty set. <!--3d row *4 2 7 2-->
2. Two is new, so insert it. <!--3d row +4 *2 7 2-->
3. Seven is new as well. <!--3d row +4 +2 *7 2-->
4. Two is already present. Return 2 as the first repeated value. <!--3d row 4 +2 7 +2-->

## Python example

```python
seen = set()
for x in [4, 2, 7, 2]:
    if x in seen:
        break
    seen.add(x)
print(x)  # 2
```

## Cost

O(n) expected time and O(n) space.

## Practice

- Repeat the Set Usage example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
