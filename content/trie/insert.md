# Trie — Insert

## Key idea

Trie insertion reuses the longest existing prefix before allocating missing nodes.

## Worked example

1. Insert cat into a trie with an existing ca path. <!--3d chain *∅ c a-->
2. Follow both existing edges without creating duplicate nodes. <!--3d chain ∅ +c *a-->
3. Create the missing t child and mark it terminal. <!--3d chain ∅ +c +a +t-->

## Python example

```python
root = {}
for word in ("car", "cat"):
    node = root
    for ch in word:
        node = node.setdefault(ch, {})
    node["$"] = True
print(sorted(root["c"]["a"]))  # ['r', 't']
```

## Cost

O(L) time and up to O(L) new nodes.

## Practice

- Repeat the Insert example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
