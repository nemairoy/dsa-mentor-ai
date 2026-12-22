# Queues — Circular Queue

## Key idea

Circular queues wrap slot indices using the remainder after division by capacity.

## Reasoning

Use the remainder after division by capacity to wrap the index after the final slot. Maintain a count to distinguish a full buffer from an empty one when the read and write positions coincide.

## Worked example

1. In a four-slot buffer the head is at 2 and the rear is at 3. <!--3d row ~· ~· *A B-->
2. Enqueue C at (3 + 1) mod 4 = 0. <!--3d row *C ~· A B-->
3. Enqueue D at index 1. The logical order is A, B, C, D. <!--3d row C *D A B-->
4. Dequeue A and move the head to 3. A size counter distinguishes full from empty. <!--3d row C D ~· +B-->

## Second example

### Wrap the head

5. In a buffer of size three, A at slot 2 precedes B at slot 0. Physical order differs from queue order. <!--3d row B · *A-->
6. Remove A. Wrapping the head to zero puts B at the front without moving it. <!--3d row *B · ~·-->
7. Enqueue C after B. The logical order is now B then C. <!--3d row +B *C ~·-->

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

In a four-slot buffer, start reading at slot 3. List the next three read positions with wraparound.
