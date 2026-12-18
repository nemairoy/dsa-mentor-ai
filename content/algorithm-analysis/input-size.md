# Algorithm Analysis — Input Size

## Key idea

Input size counts the units of work an algorithm receives. The largest stored number may be unrelated to that count.

## Worked example

1. This list has three elements, so n = 3. <!--3d row *3 9 42-->
2. Replace 42 with 999. A scan still makes three visits. <!--3d row 3 9 *999-->
3. Appending one item changes n to 4. A scan now makes four visits. <!--3d row 3 9 999 +1-->

## Cost

O(n) time to scan n entries.

## Practice

- Repeat the Input Size example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
