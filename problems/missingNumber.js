/**
 * @param {number[]} nums
 * @return {number}
 */
var missingNumber = function(nums) {
    let n = nums.length;

    // let expectedSum = (n*(n+1)/2);

    // let actualSum = nums.reduce((c, a) => a += c, 0);

    // return expectedSum - actualSum;

    let a = n;
    for(let i = 0; i<nums.length; i++) {
        a = a ^ i;
        a = a ^ nums[i];
    }
    return a;

};


let nums = [0, 1];

let answer = missingNumber(nums);

console.log(answer);