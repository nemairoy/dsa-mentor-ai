# Hash tables & sets — Set Usage

## Key idea

A set represents membership. Checking before insertion detects the first repeated item.

## Reasoning

A set represents membership. Before reading position i, the set contains precisely the distinct values at earlier positions. Test first and insert second so a value cannot count as its own earlier occurrence.

## Worked example

1. Insert 4 into the empty set. <!--3d row *4 2 7 2-->
2. Two is new, so insert it. <!--3d row +4 *2 7 2-->
3. Seven is new as well. <!--3d row +4 +2 *7 2-->
4. Two is already present. Return 2 as the first repeated value. <!--3d row 4 +2 7 +2-->

## Second example

### All values distinct

5. Test membership before inserting 3. A new value cannot be a repeat. <!--3d row *3 1 2-->
6. One differs from every earlier key. Add it to the set. <!--3d row +3 *1 2-->
7. Two is also new. Seeing as many distinct keys as positions confirms there was no duplicate. <!--3d row +3 +1 +2-->

## Python example

```python
seen = set()
for x in [4, 2, 7, 2]:
    if x in seen:
        break
    seen.add(x)
print(x)  # 2
```

## Cost

O(n) expected time and O(n) space.

## Practice

Find the first repeated value in [3, 8, 5, 8, 3] and list the set immediately before the repeat.
