# Trie — Starts With

## Key idea

A prefix search succeeds when all prefix characters are consumed, even at a nonterminal node.

## Worked example

1. Ask whether any word begins with ca. <!--3d chain *∅ c a r-->
2. The root has a c child. <!--3d chain ∅ *c a r-->
3. The next child is a. The prefix exists even though the word continues. <!--3d chain ∅ +c +a r-->

## Cost

O(p) time for prefix length p.

## Practice

- Repeat the Starts With example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
