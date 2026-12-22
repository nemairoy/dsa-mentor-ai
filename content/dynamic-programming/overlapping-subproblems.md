# Dynamic programming — Overlapping Subproblems

## Key idea

Overlapping subproblems occur when different branches request the same state.

## Reasoning

Repeated work occurs when separate branches ask the same question with identical inputs. Draw the call tree and group matching arguments. One answer per distinct state is enough whenever the result depends only on that state.

## Worked example

1. Expand F4 into F3 and F2. <!--3d tree *F4 F3 F2 F2 F1-->
2. F3 requests F2 again as well as F1. <!--3d tree F4 *F3 F2 *F2 F1-->
3. Cache F2 = 1 once. Both branches can reuse that result. <!--3d tree F4 F3 +F2 +F2 F1-->

## Second example

### Climbing stairs

4. Climb four stairs with steps of size one or two. The last jump comes from stair three or two. <!--3d tree *S4 S3 S2 S2 S1-->
5. Both branches ask for the number of ways to reach stair two. The earlier path does not affect that answer. <!--3d tree S4 *S3 S2 *S2 S1-->
6. Two single steps and one double step are the two ways to reach stair two. Reuse that count in both branches. <!--3d tree S4 S3 +S2 +S2 S1-->
7. There are three ways to reach stair three. The two last-jump cases together produce five routes. <!--3d tree +S4 +S3 +S2 +S2 +S1-->

## Cost

O(n) time and O(n) space with memoization.

## Practice

In the Fibonacci call tree for F(5), find every occurrence of F(2). Which work can be shared?
