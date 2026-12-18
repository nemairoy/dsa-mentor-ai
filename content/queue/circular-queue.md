# Queue — Circular Queue

## Key idea

Circular queues wrap slot indices using the remainder after division by capacity.

## Worked example

1. In a four-slot buffer the head is at 2 and the rear is at 3. <!--3d row ~· ~· *A B-->
2. Enqueue C at (3 + 1) mod 4 = 0. <!--3d row *C ~· A B-->
3. Enqueue D at index 1. The logical order is A, B, C, D. <!--3d row C *D A B-->
4. Dequeue A and move the head to 3. A size counter distinguishes full from empty. <!--3d row C D ~· +B-->

## Python example

```python
buffer = [None, None, "A", "B"]
head, rear = 2, 3
for item in ("C", "D"):
    rear = (rear + 1) % len(buffer)
    buffer[rear] = item
print([buffer[(head+i) % 4] for i in range(4)])  # ['A', 'B', 'C', 'D']
```

## Cost

O(1) time per operation and O(k) storage for capacity k.

## Practice

- Repeat the Circular Queue example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
