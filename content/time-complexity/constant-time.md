# Time Complexity — Constant Time

## Key idea

Constant time means the number of operations stays bounded as input grows.

## Worked example

1. Read element 1 by its array offset. <!--3d row 2 *5 9-->
2. Append two elements. The requested offset is unchanged. <!--3d row 2 *5 9 4 8-->
3. Even after another append a single indexed read returns 5. <!--3d row 2 +5 9 4 8 7-->

## Cost

Θ(1) time.

## Practice

- Repeat the Constant Time example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
