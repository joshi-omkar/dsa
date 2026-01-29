/**
 * @param {number[]} nums
 * @return {number}
 */
var singleNumber = function(nums) {
    let n = nums.length;
    let a = 0;
    for(let i = 0; i<nums.length; i++) {
        a ^= nums[i];
    }

    return a;
};

let nums = [4,1,2,1,2];

let answer = singleNumber(nums);

console.log(answer);