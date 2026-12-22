# Time complexity — Quadratic Time

## Key idea

A nested loop that visits every ordered pair performs n operations for each of n outer iterations.

## Reasoning

For each outer iteration, count how many inner iterations actually run. A full square gives n × n. A triangular scan visits fewer pairs, but summing its shrinking row lengths still gives a quadratic leading term.

## Worked example

1. The first outer iteration visits three columns. <!--3d grid *1 *2 *3 4 5 6 7 8 9-->
2. The second visits the same number of columns. <!--3d grid +1 +2 +3 *4 *5 *6 7 8 9-->
3. Three rows of three give nine visits. Doubling both dimensions quadruples the work. <!--3d grid +1 +2 +3 +4 +5 +6 +7 +8 +9-->

## Second example

### Unique pairs

4. Compare three distinct items in unordered pairs. The first item can pair with B or C. <!--3d grid ~· *AB *AC ~· ~· BC ~· ~· ~·-->
5. BA repeats AB. From B only C remains useful. <!--3d grid ~· +AB +AC ~· ~· *BC ~· ~· ~·-->
6. C has no later partner. Avoiding duplicate work nearly halves the count, but the leading term still grows quadratically. <!--3d grid ~· +AB +AC ~· ~· +BC ~· ~· ~·-->

## Cost

Θ(n²) time.

## Practice

List all unordered pairs of four distinct items and compare the count with the full square.
