# Trie — Revision Summary

## Key idea

Reconstruct the example from memory. Compare your final answer with the last step.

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

## Review the chapter

- Each trie edge consumes a character. A terminal flag marks a complete word.
- Trie insertion reuses the longest existing prefix before allocating missing nodes.
- Exact lookup must reach a terminal node after consuming every character.
- A prefix search succeeds when all prefix characters are consumed, even at a nonterminal node.
- Deleting a word clears its terminal flag and removes only unused branches.
- Autocomplete follows the prefix and enumerates terminal descendants.
- Word break marks a boundary reachable when a dictionary word starts at a reachable boundary and ends there.

## Practice

- Repeat the Insert example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
