# Fenwick Tree — Binary Indexed Tree Model

## Key idea

A Fenwick tree stores sums of overlapping suffixes of prefixes. The structure uses one-based indices.

## Worked example

1. Start with [2, 1, 5, 3]. Cell 1 stores only 2. <!--3d row1 *2 1 5 3-->
2. Cell 2 combines positions 1 and 2. Cell 3 stores 5. <!--3d row1 2 *3 5 3-->
3. Cell 4 covers positions 1 through 4 and stores 11. <!--3d row1 2 3 5 +11-->

## Cost

O(n) storage and O(log n) time per prefix query.

## Practice

- Repeat the Binary Indexed Tree Model example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
