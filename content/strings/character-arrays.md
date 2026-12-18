# Strings — Character Arrays

## Key idea

A character array gives each character its own editable position.

## Worked example

1. Split the word cat into three characters. <!--3d row *c a t-->
2. Replace the character at index 0 with b. <!--3d row *b a t-->
3. Join the characters to obtain bat. The original string can stay unchanged. <!--3d row +b +a +t-->

## Python example

```python
chars = list("cat")
chars[0] = "b"
print("".join(chars))  # bat
```

## Cost

O(n) time and space to copy n characters.

## Practice

- Repeat the Character Arrays example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
