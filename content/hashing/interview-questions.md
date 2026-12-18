# Hashing — Interview Questions

## Key idea

Explain your choice aloud. What condition makes each move safe, and when would it fail?

A frequency map records how many times each key has appeared.

## Worked example

1. Record one occurrence of 4. <!--3d row *4 2 4 7-->
2. Add a new counter for 2. <!--3d row +4 *2 4 7-->
3. Increment the existing counter for 4 to two. <!--3d row +4 +2 *4 7-->
4. The final counts are two for 4 and one each for 2 and 7. <!--3d row +4 +2 +4 +7-->

## Python example

```python
counts = {}
for value in [4, 2, 4, 7]:
    counts[value] = counts.get(value, 0) + 1
print(counts)  # {4: 2, 2: 1, 7: 1}
```

## Cost

O(n) expected time and O(k) space for k distinct keys.

## Interview prompts

- What would you check before applying Frequency Map?
- What changes if the input doubles?
- Which assumption would you test first?

## Practice

- Repeat the Frequency Map example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
