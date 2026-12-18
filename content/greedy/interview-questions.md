# Greedy — Interview Questions

## Key idea

Explain your choice aloud. What condition makes each move safe, and when would it fail?

Huffman coding merges the two least frequent nodes so rare symbols can sit deeper in a prefix tree.

## Worked example

1. Combine weights 2 and 3 to form a subtree of weight 5. <!--3d row *2 *3 7 8-->
2. Combine 5 and 7 to form weight 12. <!--3d row *5 *7 8-->
3. The final merge produces a root of weight 20. <!--3d row *8 *12-->
4. The weighted path length equals the sum of merges, 5 + 12 + 20 = 37. <!--3d row +20-->

## Python example

```python
from heapq import heapify, heappop, heappush
weights, cost = [2, 3, 7, 8], 0
heapify(weights)
while len(weights) > 1:
    merged = heappop(weights) + heappop(weights)
    cost += merged
    heappush(weights, merged)
print(cost)  # 37
```

## Cost

O(k log k) time and O(k) space for k symbols.

## Interview prompts

- What would you check before applying Huffman Coding?
- What changes if the input doubles?
- Which assumption would you test first?

## Practice

- Repeat the Huffman Coding example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
