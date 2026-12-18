# Disjoint Set Union — Path Compression

## Key idea

Path compression rewires visited nodes to the root found during a lookup.

## Worked example

1. Start at 3 and follow the parent chain. <!--3d chain *3 2 1 0-->
2. Reach representative 0 after three links. <!--3d chain 3 2 1 *0-->
3. Assign 0 as the parent of every visited node. The next find on 3 takes one hop. <!--3d chain +3 +2 +1 +0@03,13,23-->

## Python example

```python
parent = [0, 0, 1, 2]
def find(i):
    if i != parent[i]:
        parent[i] = find(parent[i])
    return parent[i]
find(3)
print(parent)  # [0, 0, 0, 0]
```

## Cost

O(α(n)) amortized time in combination with rank.

## Practice

- Repeat the Path Compression example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
