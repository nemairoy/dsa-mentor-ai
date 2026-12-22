# Problem solving — Problem Solving Process

## Key idea

Turn a problem statement into a precise input, output and rule before writing code.

## Reasoning

Decide which outputs count as different answers before choosing a loop. For example, returning a position requires retaining an index, while returning a score only requires the value. A tie is a useful test of that distinction.

## Worked example

1. Find the first even number in this list. Return its index, or −1 if absent. <!--3d row *3 1 4-->
2. Test the values from left to right. Both 3 and 1 are odd. <!--3d row ~3 *1 4-->
3. Four is even. Its index is 2. Test an all-odd list next to check the missing case. <!--3d row ~3 ~1 +4-->

## Second example

### A tie for first

4. Two numbers tie for the lead. Agree to return the first winning index before choosing a comparison. <!--3d row *9 5 9-->
5. Save index 0. Its value beats 5, so it is still the earliest winner. <!--3d row +9 *5 9-->
6. An equal value cannot improve the index. Update only on a strict increase and return 0. <!--3d row +9 ~5 *9-->

## Cost

O(n) time and O(1) extra space here.

## Practice

For [7, 2, 7], specify the expected output for the first maximum, the last maximum and all maxima.
