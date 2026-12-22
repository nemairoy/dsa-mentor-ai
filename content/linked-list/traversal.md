# Linked lists — Traversal

## Key idea

Traversal follows one next pointer at a time until it reaches null.

## Reasoning

Traversal starts from the head and processes the current node before following its link. Test whether the current node exists at the top of the loop. Testing the next link instead can omit the tail.

## Worked example

1. Read 3 from the head. <!--3d chain *3 1 4-->
2. Follow the first link and read 1. <!--3d chain +3 *1 4-->
3. Visit 4. Its next pointer is null, so the traversal ends. <!--3d chain +3 +1 +4-->

## Second example

### A single node

4. A one-node list has a valid head and no successor. Test current before entering the loop. <!--3d chain *A-->
5. Read the value before advancing. A condition on current.next would have skipped this node. <!--3d chain +A-->
6. Advancing beyond A ends the traversal. An empty input would start in this state. <!--3d chain ~A-->

## Python example

```python
links = {3: 1, 1: 4, 4: None}
node, order = 3, []
while node is not None:
    order.append(node)
    node = links[node]
print(order)  # [3, 1, 4]
```

## Cost

O(n) time and O(1) extra space.

## Practice

List the visits for an empty list, a singleton and the chain 8 → 2 → 8.
