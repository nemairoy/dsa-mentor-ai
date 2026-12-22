# Prefix trees — Prefix lookup

## Key idea

A prefix search succeeds when all prefix characters are consumed, even at a nonterminal node.

## Reasoning

Prefix lookup succeeds once every input character has followed an existing edge. Any stored word below that point is a completion, and the prefix itself can be a complete word too.

## Worked example

1. Ask whether any word begins with ca. <!--3d chain *∅ c a r-->
2. The root has a c child. <!--3d chain ∅ *c a r-->
3. The next child is a. The prefix exists even though the word continues. <!--3d chain ∅ +c +a r-->

## Second example

### The whole word as prefix

4. A trie contains the single word “map”. The requested prefix is as long as that word. <!--3d chain *∅ m a p-->
5. All three characters follow existing edges. The query has no characters left. <!--3d chain ∅ +m +a *p-->
6. A word can be a prefix of itself. No additional child is required after p. <!--3d chain ∅ +m +a +p-->

## Cost

O(p) time for prefix length p.

## Practice

For “art” and “artist”, compare the prefix queries “ar”, “art” and “arts”.
