 /* ---------------------------------------------------------
 * HINT: How Quick Sort Works (High Level)
 *
 * 1. Choose a "pivot" value from the array
 *    (commonly the first, last, or a random element)
 *
 * 2. Partition the remaining elements into two groups:
 *    - values less than the pivot
 *    - values greater than the pivot
 *
 * 3. Recursively apply the same process to the left and right groups
 *
 * 4. Combine the results:
 *    sortedLeft + pivot + sortedRight
 *
 * Base case:
 * - Arrays with 0 or 1 element are already sorted
 *
 * ---------------------------------------------------------
 */