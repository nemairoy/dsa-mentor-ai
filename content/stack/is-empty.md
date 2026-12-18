# Stack — Is Empty

## Key idea

An empty stack has size zero. The value zero itself is a valid element.

## Worked example

1. One element containing zero is still an element. <!--3d stack *0-->
2. The size is one, so isEmpty returns false. <!--3d stack +0-->
3. Pop the element. Now size is zero and isEmpty returns true. <!--3d stack ~∅-->

## Python example

```python
stack = [0]
stack.pop()
print(not stack)  # True
```

## Cost

O(1) time.

## Practice

- Repeat the Is Empty example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
