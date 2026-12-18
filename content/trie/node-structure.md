# Trie — Node Structure

## Key idea

Each trie edge consumes a character. A terminal flag marks a complete word.

## Worked example

1. Start at the root representing the empty prefix. <!--3d chain *∅ c a t-->
2. The path c then a represents the prefix ca. <!--3d chain ∅ +c *a t-->
3. Mark t as terminal to store cat. The prefix ca need not be a word. <!--3d chain ∅ +c +a +t-->

## Cost

O(L) lookup for a word of length L with constant-time transitions.

## Practice

- Repeat the Node Structure example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
