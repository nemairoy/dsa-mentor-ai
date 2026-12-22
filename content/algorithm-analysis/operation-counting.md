# Algorithm analysis — Operation Counting

## Key idea

Counting one repeatable operation gives a machine-independent measure of work.

## Reasoning

Pick one operation, such as a comparison, and count every execution, including failed tests. Keep different types of work separate until you know how often each runs. A branch can reduce writes without reducing comparisons.

## Worked example

1. Count comparisons during a search for 7. The first comparison fails. <!--3d row *4 2 7-->
2. The second comparison also fails. <!--3d row ~4 *2 7-->
3. The third succeeds. A missing key would require all three comparisons as well. <!--3d row ~4 ~2 +7-->

## Second example

### Count comparisons

4. Finding a minimum begins by saving 8. Count comparisons between values separately from assignments. <!--3d row *8 2 6 3-->
5. The first comparison changes the minimum. The comparison counter increases by one. <!--3d row 8 *2 6 3-->
6. Keeping the old minimum still costs a comparison. Two tests have now run. <!--3d row ~8 +2 *6 3-->
7. Three is larger than two. After initializing from the first item, each of the other three costs exactly one test. <!--3d row ~8 +2 ~6 *3-->

## Cost

O(n) time and O(1) extra space.

## Practice

Count comparisons and replacements separately when finding the maximum in [8, 3, 5, 9].
