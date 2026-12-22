# Algorithm analysis — Input Size

## Key idea

Input size counts the units of work an algorithm receives. The largest stored number may be unrelated to that count.

## Reasoning

Count what the algorithm actually reads. An array of fixed-width integers is usually measured in elements, a text file in characters or bytes, and a graph in vertices and edges. Using two variables can explain work that one size hides.

## Worked example

1. This list has three elements, so n = 3. <!--3d row *3 9 42-->
2. Replace 42 with 999. A scan still makes three visits. <!--3d row 3 9 *999-->
3. Appending one item changes n to 4. A scan now makes four visits. <!--3d row 3 9 999 +1-->

## Second example

### Count two inputs

4. A merge receives two sorted lists. The first contains a and b. <!--3d row *a *b x y z-->
5. The other list has three items. Counting only the first list would miss the work of copying this one. <!--3d row a b *x *y *z-->
6. The result must hold every item from both lists. Even when one list is empty, the other still contributes its full length. <!--3d row +a +b +x +y +z-->

## Cost

O(n) time to scan n entries.

## Practice

Compare the work to read lists of lengths 3 and 20 with the work to read just the first list.
