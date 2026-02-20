import reportSortResult from "./check.js"
import inputArray from "./input.js"

/**
 * Sorting Algorithm Instructions
 *
 * Your task:
 * Implement a sorting algorithm that takes an array of numbers
 * and returns a new array sorted in ascending order.
 *
 * Rules:
 * - Do NOT use built-in sorting functions like Array.prototype.sort()
 * - You may assume the input is an array of integers
 * - The array may contain duplicates
 * - You may modify the array or return a new one (state your choice in comments)
 *
 * What we are looking for:
 * - Clear, readable code
 * - Correct sorting logic
 * - Reasonable variable names
 * - Comments explaining your thought process
 *
 *
 * Example:
 *
 * Input:  [4, 2, 7, 1, 3]
 * Output: [1, 2, 3, 4, 7]
 *
 * ---------------------------------------------------------
 * Write your solution below.
 */

// Example function signature (you may change it if needed)
function sortNumbers(arr) {
  // TODO: implement sorting logic here
  return arr.sort((a, b) => a + b)
}

reportSortResult(sortNumbers, inputArray)