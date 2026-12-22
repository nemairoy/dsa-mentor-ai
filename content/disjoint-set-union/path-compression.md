# Union–find — Path Compression

## Key idea

Path compression rewires visited nodes to the root found during a lookup.

## Reasoning

After a find discovers the root, send the visited nodes directly to it. The groups stay the same while later operations follow fewer links. Unvisited branches may also benefit if they join a compressed path.

## Worked example

1. Start at 3 and follow the parent chain. <!--3d chain *3 2 1 0-->
2. Reach representative 0 after three links. <!--3d chain 3 2 1 *0-->
3. Assign 0 as the parent of every visited node. The next find on 3 takes one hop. <!--3d chain +3 +2 +1 +0@03,13,23-->

## Second example

### Compress one branch

4. Find the root of 4. Another element 5 links into the same branch through 3. <!--3d chain *4 3 2 0 5@01,12,23,41-->
5. Redirect the nodes encountered by this find to 0. The link from 5 remains unchanged because it was never traversed. <!--3d chain 4 3 2 +0 5@03,13,23,41-->
6. A later lookup from 5 now reaches the root in two hops, using the shortcut through 3. <!--3d chain 4 *3 2 +0 *5@03,13,23,41-->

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

Compress a chain 4 → 3 → 2 → 1. Compare the first and second finds of 4.
