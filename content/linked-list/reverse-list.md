# Linked lists — Reverse List

## Key idea

Reverse one link at a time after saving the unread suffix. The previous pointer becomes the new head.

## Reasoning

The previous pointer leads to the reversed prefix while current leads to the untouched suffix. Save the next node before reversing the current link. Moving both pointers forward grows the prefix by one without losing the remaining nodes.

## Worked example

1. Start at A with previous set to null. <!--3d chain *A B C@01,12-->
2. Save B and point A to null. Advance to B. <!--3d chain +A *B C@12-->
3. Save C and point B back to A. <!--3d chain +A +B *C@10-->
4. Point C back to B. The new head is C and the order is C, B, A. <!--3d chain +A +B +C@10,21-->

## Second example

### Reverse a short list

5. Use a two-node list to check both ends of reversal. Keep B reachable before rewiring A. <!--3d chain *A B-->
6. A now ends the reversed portion. Advance the previous pointer to A and current to B. <!--3d chain +A *B@-->
7. B was the original tail. Linking it to A produces the new order B then A, with B as head. <!--3d chain +A +B@10-->

## Python example

```python
links = {"A": "B", "B": "C", "C": None}
prev, node = None, "A"
while node is not None:
    following = links[node]
    links[node] = prev
    prev, node = node, following
print(prev, links[prev], links[links[prev]])  # C B A
```

## Cost

O(n) time and O(1) extra space.

## Practice

Reverse A → B → C. Write the values of previous, current and next immediately before each link change.
