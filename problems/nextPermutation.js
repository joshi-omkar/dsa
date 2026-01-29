/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var nextPermutation = function (nums) {
    let firstSmallest; //2
    let firstSmallestIndex = -1;

    for (let i = nums.length - 2; i >= 0; i--) {
        if (nums[i] < nums[i + 1]) {
            firstSmallest = nums[i];
            firstSmallestIndex = i;
            break;
        }
    }

    if (firstSmallestIndex === -1) {
        nums.reverse();
        return;
    }

    for (let i = nums.length - 1; i > firstSmallestIndex; i--) {
        if (nums[i] > firstSmallest) {
            [nums[firstSmallestIndex], nums[i]] = [nums[i], nums[firstSmallestIndex]];
            break;
        }
    }

    let left = firstSmallestIndex + 1,
        right = nums.length - 1;
    while (left < right) {
        [nums[left], nums[right]] = [nums[right], nums[left]];
        left++;
        right--;
    }
};

let answer = nextPermutation([2, 1, 5, 4, 3, 0, 0]);

// console.log(answer);
