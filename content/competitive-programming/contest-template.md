# Competitive Programming — Contest Template

## Key idea

Separate parsing, solving and output so each part can be tested independently.

## Worked example

1. Read the case count and exactly one case at a time. <!--3d chain *read solve print-->
2. Pass only the current case to the solver. Reset state before the next case. <!--3d chain +read *solve print-->
3. Print one result per case and check for extra whitespace or debugging messages. <!--3d chain +read +solve +print-->

## Cost

O(n) total work for a sum over n input values.

## Practice

- Repeat the Contest Template example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
