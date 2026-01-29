/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var sortColors = function(nums) {
  
    let n = nums.length;

    let low = 0, mid = 0, high = nums.length - 1;

        // Traverse until mid crosses high
        while (mid <= high) {
            // If element is 0, swap with low, move both low and mid forward
            if (nums[mid] === 0) {
                [nums[mid], nums[low]] = [nums[low], nums[mid]];
                mid++;
                low++;
            }
            // If element is 1, just move mid forward
            else if (nums[mid] === 1) {
                mid++;
            }
            // If element is 2, swap with high, move only high backward
            else {
                [nums[mid], nums[high]] = [nums[high], nums[mid]];
                high--;
            }
        }
        console.log(nums)
};


let nums = [0,1,2,1,2,0];

let answer = sortColors(nums);