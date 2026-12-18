# Strings — Practice

## Key idea

Pause before each step and predict the next state. Then compare it with the walkthrough.

Direct pattern matching checks each possible alignment until every character agrees.

## Worked example

1. Find abc in ababc. At offset zero the third character is a instead of c. <!--3d row *a *b *a b c-->
2. At offset one the first character b already fails. <!--3d row ~a *b a b c-->
3. At offset two all three characters agree. <!--3d row ~a ~b *a *b *c-->
4. Return the starting index 2. No earlier offset matched. <!--3d row ~a ~b +a +b +c-->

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

- Repeat the Pattern Matching example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
