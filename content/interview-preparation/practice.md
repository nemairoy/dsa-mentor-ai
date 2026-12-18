# Interview Preparation — Practice

## Key idea

Pause before each step and predict the next state. Then compare it with the walkthrough.

A mock interview should connect the contract, reasoning and tests to one concrete solution.

## Worked example

1. Clarify that the task is the first occurrence of 7 in an unsorted list. <!--3d chain *ask solve test-->
2. Propose a scan. Every skipped item differs from 7, so the first equality is sufficient. <!--3d chain +ask *solve test-->
3. Trace [3, 7, 7] and return 1. Then test a missing value and discuss the linear upper bound. <!--3d chain +ask +solve +test-->

## Cost

O(n) time and O(1) extra space for the example scan.

## Practice

- Repeat the Mock Interview Flow example with one changed input. Which step changes first?
- Explain why the final state follows from the previous one.
