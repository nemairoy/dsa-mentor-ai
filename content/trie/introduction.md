# Trie — Introduction

## Key idea

Trace the first move and identify the rule behind it.

Each trie edge consumes a character. A terminal flag marks a complete word.

## Worked example

1. Start at the root representing the empty prefix. <!--3d chain *∅ c a t-->
2. The path c then a represents the prefix ca. <!--3d chain ∅ +c *a t-->
3. Mark t as terminal to store cat. The prefix ca need not be a word. <!--3d chain ∅ +c +a +t-->

## Cost

O(L) lookup for a word of length L with constant-time transitions.

## What comes next

- Insert — Trie insertion reuses the longest existing prefix before allocating missing nodes.
- Search — Exact lookup must reach a terminal node after consuming every character.
- Starts With — A prefix search succeeds when all prefix characters are consumed, even at a nonterminal node.
- Delete Word — Deleting a word clears its terminal flag and removes only unused branches.
- Autocomplete — Autocomplete follows the prefix and enumerates terminal descendants.
- Word Break — Word break marks a boundary reachable when a dictionary word starts at a reachable boundary and ends there.

## Practice

- Repeat the Node Structure example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
