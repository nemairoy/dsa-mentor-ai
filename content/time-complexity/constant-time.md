# Time complexity — Constant Time

## Key idea

Constant time means the number of operations stays bounded as input grows.

## Reasoning

With fixed-width cells, the address of slot i is the base address plus i times the cell width. The calculation uses the same number of operations at any valid index. Finding i from a value could be a separate search.

## Worked example

1. Read element 1 by its array offset. <!--3d row 2 *5 9-->
2. Append two elements. The requested offset is unchanged. <!--3d row 2 *5 9 4 8-->
3. Even after another append a single indexed read returns 5. <!--3d row 2 +5 9 4 8 7-->

## Second example

### Look up the tail

4. An array stores its length. Subtract one to locate the last element directly. <!--3d row 8 *3-->
5. The index changes but computing it still takes one subtraction. <!--3d row 8 3 5 9 *2-->
6. No earlier element needs inspection. Direct indexing and a known length are what make the lookup constant time. <!--3d row 8 3 5 9 +2-->

## Cost

Θ(1) time.

## Practice

If the base address is 200 and each item occupies 8 bytes, find the address of slot 5.
