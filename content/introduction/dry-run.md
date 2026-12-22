# Problem solving — Dry Run

## Key idea

A dry run follows real inputs through each instruction and records the state after the instruction.

## Reasoning

Use one column per variable and one row per executed instruction. Copy unchanged variables into the next row so that a skipped update is visible. The first row that differs from the expected state locates the mistake.

## Worked example

1. Start with a total of zero and process 3. The total becomes 3. <!--3d row *3 1 4-->
2. Process 1. The sum of the first two items is now 4. <!--3d row +3 *1 4-->
3. Add 4. All three items sum to 8. <!--3d row +3 +1 +4-->

## Second example

### Trace a product

4. Trace multiplication instead of addition. Start at one because multiplying by one preserves the first input. <!--3d row *2 0 5-->
5. Write zero in the accumulator. The previous product has been replaced. <!--3d row +2 *0 5-->
6. The final update still gives zero. A trace records the last operation even when the result stays the same. <!--3d row +2 +0 +5-->

## Cost

O(n) time for one pass.

## Practice

Make a trace table for a product over [3, −1, 0, 2]. Include the initial accumulator.
