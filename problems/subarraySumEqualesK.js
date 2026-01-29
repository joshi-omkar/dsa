/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var subarraySum = function(nums, k) {
    
    // let maxSumArraylength = 0;

    // for(let i = 0; i<nums.length; i++) {

    //     for (let j = i; j<nums.length; j++) {

    //         let currentSum = 0;

    //         for (let p = i; p<=j; p++) {
    //             currentSum += nums[p];
    //         }

    //         if (currentSum === k) {
    //             // maxSumArraylength = Math.max(maxSumArraylength, j-i+1);
    //             maxSumArraylength++;
    //         }

    //     }

    // }

    // return maxSumArraylength;

    let map = new Map();
    map.set(0, 1); // base case

    let sum = 0;
    let count = 0;

    for (let num of nums) {
        sum += num;

        if (map.has(sum - k)) {
            count += map.get(sum - k);
        }

        map.set(sum, (map.get(sum) || 0) + 1);
    }

    return count;

};

let nums = [1,2,1,2,1];

let k = 3;

let answer = subarraySum(nums, k);

console.log(answer);