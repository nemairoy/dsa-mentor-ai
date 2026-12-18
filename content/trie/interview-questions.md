# Trie — Interview Questions

## Key idea

Explain your choice aloud. What condition makes each move safe, and when would it fail?

Autocomplete follows the prefix and enumerates terminal descendants.

## Worked example

1. Find completions beginning with c. <!--3d tree *c a · r t-->
2. Follow a to reach the requested prefix ca. <!--3d tree c *a · r t-->
3. Visit both terminal children in alphabetical order. Suggest car and cat. <!--3d tree +c +a · +r +t-->

## Cost

O(p + v) node visits for prefix length p and v visited descendants.

## Interview prompts

- What would you check before applying Autocomplete?
- What changes if the input doubles?
- Which assumption would you test first?

## Practice

- Repeat the Autocomplete example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
