# Trie — Search

## Key idea

Exact lookup must reach a terminal node after consuming every character.

## Worked example

1. Search for ca in a trie containing only cat. <!--3d chain *∅ c a t-->
2. Follow the c edge successfully. <!--3d chain ∅ *c a t-->
3. Stop at a. The prefix exists but its terminal flag is false, so exact lookup fails. <!--3d chain ∅ +c *a ~t-->

## Cost

O(L) time.

## Practice

- Repeat the Search example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
