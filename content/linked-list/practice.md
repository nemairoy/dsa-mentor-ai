# Linked List — Practice

## Key idea

Pause before each step and predict the next state. Then compare it with the walkthrough.

Floyd’s cycle test advances slow once and fast twice. A meeting after movement proves there is a cycle.

## Worked example

1. Start both pointers at A. The link from D returns to B. <!--3d chain *A B C D@01,12,23,31-->
2. Slow is on B and fast is on C. <!--3d chain A *B *C D@01,12,23,31-->
3. Slow reaches C. Fast passes D and wraps to B. <!--3d chain A *B *C D@01,12,23,31-->
4. Both pointers reach D. The cycle is confirmed. <!--3d chain A B C +D@01,12,23,31-->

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

- Repeat the Cycle Detection example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
