# Strings — Frequency Counting

## Key idea

Store one counter per distinct character and increment it on every occurrence.

## Reasoning

Each character selects its own counter, so changing the order of a word leaves its frequency map unchanged. Comparing two complete maps is enough to test whether the same letters occur equally often.

## Worked example

1. Reading the first a creates a counter of one. <!--3d row *a b a c-->
2. Reading b creates a separate counter of one. <!--3d row +a *b a c-->
3. The second a raises its existing count to two. <!--3d row +a +b *a c-->
4. After c the frequencies are a = 2, b = 1 and c = 1. <!--3d row +a +b +a +c-->

## Second example

### Check an anagram

5. To compare “eat” with “tea”, count each character of the first word. <!--3d row *e *a *t-->
6. Read t from the second word and spend its matching occurrence. Its original position does not matter. <!--3d row e a ~t-->
7. Consume e and a. Every count reached zero without going negative, proving the words are anagrams. <!--3d row +e +a +t-->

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

Compare the character counts of “listen” and “silent”.
