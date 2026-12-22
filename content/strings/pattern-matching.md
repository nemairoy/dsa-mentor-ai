# Strings — Pattern Matching

## Key idea

Direct pattern matching checks each possible alignment until every character agrees.

## Reasoning

A pattern of length m can begin only where m text positions remain. Try offsets from zero through n − m inclusive. Stop a comparison at the first mismatch and advance by one to preserve overlaps.

## Worked example

1. Find abc in ababc. At offset zero the third character is a instead of c. <!--3d row *a *b *a b c-->
2. At offset one the first character b already fails. <!--3d row ~a *b a b c-->
3. At offset two all three characters agree. <!--3d row ~a ~b *a *b *c-->
4. Return the starting index 2. No earlier offset matched. <!--3d row ~a ~b +a +b +c-->

## Second example

### Overlapping matches

5. Find all occurrences of “aa” in “aaa”. The first comparison succeeds. <!--3d row *a *a a-->
6. Shift by one position to keep the shared middle letter. Shifting by the pattern length would skip this second match. <!--3d row a *a *a-->
7. A length-two pattern needs two available letters. Index 1 is the final valid start. <!--3d row +a +a +a-->

## Python example

```python
def locate(text, pattern):
    for i in range(len(text) - len(pattern) + 1):
        if all(text[i+j] == ch for j, ch in enumerate(pattern)):
            return i
    return -1
print(locate("ababc", "abc"))  # 2
```

## Cost

O(nm) worst-case time and O(1) extra space for direct matching.

## Practice

List every starting position of “aba” in “ababa”. Include overlapping matches.
