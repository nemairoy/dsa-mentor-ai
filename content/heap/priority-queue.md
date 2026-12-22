# Heaps & priority queues — Priority Queue

## Key idea

A priority queue serves the most urgent entry first. Here smaller numbers are more urgent.

## Reasoning

A priority queue returns an entry with the best priority. A binary heap exposes that entry at the root while insertion and removal repair just one path. Include arrival order in the comparison if ties must be served first-in, first-out.

## Worked example

1. Priority 2 is served before 4 or 5. <!--3d tree *2 5 4-->
2. A new priority 1 arrives at the next free leaf. <!--3d tree 2 5 4 *1-->
3. Sift 1 past 5 and 2. It becomes the next item to serve. <!--3d tree +1 +2 4 +5-->

## Second example

### A late urgent task

4. Lower numbers mean greater urgency. The task at priority 3 currently leads. <!--3d tree *3 8 5-->
5. Insert the new task as the next leaf. It outranks its parent and rises above 8. <!--3d tree 3 8 5 *1-->
6. The arriving task also outranks 3, so promote it again. <!--3d tree 3 *1 5 8-->
7. The most urgent item is now first, even though it arrived last. <!--3d tree +1 3 5 8-->

## Cost

O(log n) insertion and extraction with O(1) peek.

## Practice

Enqueue three jobs with priorities 4, 1 and 1. Define how equal priorities should be ordered.
