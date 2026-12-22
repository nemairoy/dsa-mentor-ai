# Prefix trees — Search

## Key idea

Exact lookup must reach a terminal node after consuming every character.

## Reasoning

Exact lookup requires both a matching path and a terminal flag on the final node. Stop at the first missing edge. A successful path alone proves only that at least one word begins with those letters.

## Worked example

1. Search for ca in a trie containing only cat. <!--3d chain *∅ c a t-->
2. Follow the c edge successfully. <!--3d chain ∅ *c a t-->
3. Stop at a. The prefix exists but its terminal flag is false, so exact lookup fails. <!--3d chain ∅ +c *a ~t-->

## Second example

### Missing branch

4. Only “dog” is stored. Start at the root and follow one edge per input letter. <!--3d chain *∅ d o g-->
5. Both words start with d and o. One query character remains. <!--3d chain ∅ +d +o g-->
6. The only next edge is g. A shared prefix cannot prove the entire word exists. <!--3d chain ∅ +d +o ~g-->

## Cost

O(L) time.

## Practice

Store “stone” and “stove”. Compare exact lookups of “sto”, “stone” and “store”.
