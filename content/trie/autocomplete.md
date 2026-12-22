# Prefix trees — Autocomplete

## Key idea

Autocomplete follows the prefix and enumerates terminal descendants.

## Reasoning

First navigate to the prefix node, then visit only its descendants. Emit a result at each terminal marker. Visiting branches alphabetically gives alphabetical completions and lets you stop once a requested limit is reached.

## Worked example

1. Find completions beginning with c. <!--3d tree *c a · r t-->
2. Follow a to reach the requested prefix ca. <!--3d tree c *a · r t-->
3. Visit both terminal children in alphabetical order. Suggest car and cat. <!--3d tree +c +a · +r +t-->

## Second example

### A suggestion limit

4. Words bag, bat and bed share the initial b. Request the first two suggestions alphabetically. <!--3d tree *b a e g t d ·-->
5. Explore a before e. Under a, take g before t to produce bag first. <!--3d tree b *a e +g t d ·-->
6. The second ending fills the request. The entire e branch can stay unexplored. <!--3d tree b +a ~e +g +t ~d ·-->

## Cost

O(p + v) node visits for prefix length p and v visited descendants.

## Practice

For “car”, “cart”, “cat” and “dog”, list the first two alphabetical suggestions for “ca”.
