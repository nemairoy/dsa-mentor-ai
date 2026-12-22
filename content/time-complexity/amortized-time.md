# Time complexity — Amortized Time

## Key idea

A dynamic array pays for occasional copying by doubling its capacity. The total copies form a geometric sum.

## Reasoning

When capacity doubles, old arrays copied during growth have sizes 1, 2, 4 and so on. Their total is less than twice the final number of items. Spread that work over all appends to obtain a constant amortized cost.

## Worked example

1. Capacity two is full. The next append needs a larger buffer. <!--3d row *A B-->
2. Double to four, copy two items and write C. <!--3d row +A +B *C ·-->
3. Appending D uses the spare slot without copying. <!--3d row A B C *D-->
4. Grow to eight. Copying 2 + 4 items across these expansions is linear in the final capacity. <!--3d row +A +B +C +D *E · · ·-->

## Second example

### Cross a capacity limit

5. Four items occupy four slots. Appending one more now requires space for the old items and the new one. <!--3d row +A +B +C +D-->
6. Allocate eight slots, copy the four old entries and write E. This particular append costs five writes. <!--3d row *A *B *C *D E · · ·-->
7. F, G and H each cost one write. Across these four appends the average cost was two writes. <!--3d row +A +B +C +D +E *F *G *H-->

## Cost

O(1) amortized append and O(n) worst-case append.

## Practice

Start with capacity one and count how many old entries are copied during nine appends.
