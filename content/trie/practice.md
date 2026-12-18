# Trie — Practice

## Key idea

Pause before each step and predict the next state. Then compare it with the walkthrough.

Word break marks a boundary reachable when a dictionary word starts at a reachable boundary and ends there.

## Worked example

1. Try to split catdog using cat and dog. Boundary zero is reachable. <!--3d row *c a t d o g-->
2. The first trie walk reaches a terminal after cat. Begin another walk at index 3. <!--3d row +c +a +t *d o g-->
3. Dog ends at the final boundary. The entire string can be segmented. <!--3d row +c +a +t +d +o +g-->

## Cost

O(nL) time with maximum word length L and O(n) extra space besides the trie.

## Practice

- Repeat the Word Break example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
