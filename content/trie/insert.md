# Prefix trees — Insert

## Key idea

Trie insertion reuses the longest existing prefix before allocating missing nodes.

## Reasoning

A trie stores one character per edge. Reuse a matching path and allocate only missing links. A terminal marker allows a complete word to end at a node that also leads to longer words.

## Worked example

1. Insert cat into a trie with an existing ca path. <!--3d chain *∅ c a-->
2. Follow both existing edges without creating duplicate nodes. <!--3d chain ∅ +c *a-->
3. Create the missing t child and mark it terminal. <!--3d chain ∅ +c +a +t-->

## Second example

### Insert a shorter word

4. The trie already contains “ant”. Insert the shorter word “an” by following its existing letters. <!--3d chain ∅ a n *t-->
5. Both edges exist. Stop at n without deleting the outgoing link to t. <!--3d chain ∅ +a *n t-->
6. Mark n terminal. The existing marker on t remains intact, so both lookups succeed. <!--3d chain ∅ a +n +t-->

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

Insert “car”, “cart” and “cat” in order. Count the new nodes created for each word.
