# Linked lists — Cycle Detection

## Key idea

Floyd’s cycle test advances slow once and fast twice. A meeting after movement proves there is a cycle.

## Reasoning

Inside a cycle, the faster pointer gains one link per iteration relative to the slower one. This gap eventually wraps around the cycle and the pointers meet. Compare node identity so duplicate values cannot create a false meeting.

## Worked example

1. Start both pointers at A. The link from D returns to B. <!--3d chain *A B C D@01,12,23,31-->
2. Slow is on B and fast is on C. <!--3d chain A *B *C D@01,12,23,31-->
3. Slow reaches C. Fast passes D and wraps to B. <!--3d chain A *B *C D@01,12,23,31-->
4. Both pointers reach D. The cycle is confirmed. <!--3d chain A B C +D@01,12,23,31-->

## Second example

### A chain without a loop

5. Check for a meeting only after moving. Their shared starting position proves nothing. <!--3d chain *A B C D-->
6. Fast has one more link available, so taking another two-hop step is safe. <!--3d chain A *B *C D-->
7. The second hop passes D. A walk trapped in a cycle could never reach a null reference. <!--3d chain A B +C ~D-->

## Python example

```python
links = {"A": "B", "B": "C", "C": "D", "D": "B"}
slow = fast = "A"
while fast is not None and links[fast] is not None:
    slow, fast = links[slow], links[links[fast]]
    if slow == fast:
        break
print(slow)  # D
```

## Cost

O(n) time and O(1) extra space.

## Practice

Draw A → B → C → D with D pointing back to B. Trace both pointers until they meet.
