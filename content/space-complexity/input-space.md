# Space Complexity — Input Space

## Key idea

Input storage is the memory already occupied by the values the algorithm receives.

## Worked example

1. Two fixed-width values occupy two slots. <!--3d row *2 *5-->
2. Four values occupy twice as many slots. <!--3d row *2 *5 *8 *1-->
3. A scan still needs only an index and accumulator. Input size and extra memory are different counts. <!--3d row 2 5 8 +1-->

## Cost

Θ(n) input space and O(1) additional space for a scan.

## Practice

- Repeat the Input Space example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
