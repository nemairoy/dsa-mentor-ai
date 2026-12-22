# Linked lists — Node Structure

## Key idea

A singly linked node holds a value and a reference to its successor.

## Reasoning

Each node owns a value and a reference to its successor. Distinct nodes can store the same value. A chain ends when a link is null, so adjacent nodes can live at unrelated memory addresses.

## Worked example

1. Head points to the node holding 7. <!--3d chain *7 2 9-->
2. Follow next to the node holding 2. Physical addresses need not be adjacent. <!--3d chain 7 *2 9-->
3. The final node has a null next pointer. <!--3d chain 7 2 +9-->

## Second example

### Two equal nodes

4. This chain starts with two nodes containing 7. Their positions in memory distinguish them. <!--3d chain *7 7 3-->
5. The value stays the same after following next, but the current node has changed. <!--3d chain 7 *7 3-->
6. The second node points to 3. Comparing references distinguishes the two nodes even when their data matches. <!--3d chain 7 7 +3-->

## Cost

O(1) per link access.

## Practice

Draw two nodes that both store 4 and link them to a final node containing 9. Label the references.
