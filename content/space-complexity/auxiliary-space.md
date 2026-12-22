# Space complexity — Auxiliary Space

## Key idea

Auxiliary space counts working memory beyond the supplied input and any separately counted output.

## Reasoning

List the storage that exists at the same moment. A counter reused by a loop occupies one slot across all iterations. A list of saved partial answers grows with the number of entries it keeps.

## Worked example

1. Remember one running maximum, initially 4. <!--3d row *4 1 7-->
2. One cannot improve the maximum. No second array is allocated. <!--3d row 4 *1 7-->
3. Replace the maximum with 7. The number of working variables stayed constant. <!--3d row 4 1 +7-->

## Second example

### Output versus scratch

4. Build an output containing every even value. The original array is supplied by the caller. <!--3d row *2 5 8-->
5. Append 2. Skip 5 and keep only the current scan position as working state. <!--3d row +2 *5 8-->
6. The answer can grow to n entries. Excluding that returned list, the scan needs only constant working storage. <!--3d row +2 ~5 +8-->

## Cost

O(1) auxiliary space.

## Practice

Compare the working space of summing values with storing every intermediate total.
