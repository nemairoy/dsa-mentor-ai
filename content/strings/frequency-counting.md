# Strings — Frequency Counting

## Key idea

Store one counter per distinct character and increment it on every occurrence.

## Worked example

1. Reading the first a creates a counter of one. <!--3d row *a b a c-->
2. Reading b creates a separate counter of one. <!--3d row +a *b a c-->
3. The second a raises its existing count to two. <!--3d row +a +b *a c-->
4. After c the frequencies are a = 2, b = 1 and c = 1. <!--3d row +a +b +a +c-->

## Python example

```python
counts = {}
for ch in "abac":
    counts[ch] = counts.get(ch, 0) + 1
print(counts)  # {'a': 2, 'b': 1, 'c': 1}
```

## Cost

O(n) expected time and O(k) space for k distinct characters.

## Practice

- Repeat the Frequency Counting example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
