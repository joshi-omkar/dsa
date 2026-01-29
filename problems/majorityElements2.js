/**
 * @param {number[]} nums
 * @return {number[]}
 */
var majorityElement = function (nums) {

    let arr = [];

    let count1 = 0, count2 = 0;
    let element1 = null, element2 = null;

    for (let i = 0; i < nums.length; i++) {
        let num = nums[i];

        if (num === element1) {
            count1++;
        } else if (num === element2) {
            count2++;
        } else if (count1 === 0) {
            element1 = num;
            count1 = 1;
        } else if (count2 === 0) {
            element2 = num;
            count2 = 1;
        } else {
            count1--;
            count2--;
        }
    }

    count1 = 0;
    count2 = 0;

    for (let i = 0; i < nums.length; i++) {
        if (nums[i] === element1) count1++;
        else if (nums[i] === element2) count2++;
    }

    let limit = Math.floor(nums.length / 3);

    if (count1 > limit) arr.push(element1);
    if (count2 > limit) arr.push(element2);

    return arr;
};

let nums = [1,2,1,2,2,3,3,1];

let answer = majorityElement(nums);

console.log(answer)