# Heap — Interview Questions

## Key idea

Explain your choice aloud. What condition makes each move safe, and when would it fail?

A priority queue serves the most urgent entry first. Here smaller numbers are more urgent.

## Worked example

1. Priority 2 is served before 4 or 5. <!--3d tree *2 5 4-->
2. A new priority 1 arrives at the next free leaf. <!--3d tree 2 5 4 *1-->
3. Sift 1 past 5 and 2. It becomes the next item to serve. <!--3d tree +1 +2 4 +5-->

## Cost

O(log n) insertion and extraction with O(1) peek.

## Interview prompts

- What would you check before applying Priority Queue?
- What changes if the input doubles?
- Which assumption would you test first?

## Practice

- Repeat the Priority Queue example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
