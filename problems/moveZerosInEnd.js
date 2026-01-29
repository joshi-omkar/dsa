/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var moveZeroes = function (nums) {
    // if (nums.length === 0) {
    //     return nums;
    // }

    // let tempArray = new Array(nums.length).fill(0);

    // let indexForTempArray = 0;

    // for (let i = 0; i < nums.length; i++) {
    //     if (nums[i] !== 0) {
    //         tempArray[indexForTempArray] = nums[i];
    //         indexForTempArray++;
    //     }
    // }

    // for (let i = 0; i < nums.length; i++) {
    //     nums[i] = tempArray[i];
    // }
    if (nums.length === 0) {
        return nums;
    }

    let j = -1;

    for(let i = 0; i<nums.length; i++) {
        if(nums[i] === 0) {
            j = i;
            break;
        }
    }

    if(j === -1) {
        return j;
    }

    let i = j+1;

    while (i < nums.length) {
        if (nums[i] !== 0) {
            [nums[j], nums[i]] = [nums[i], nums[j]];
            j++;
        }

        i++;

    }

    console.log(nums)
};


let swap = (a, b) => {
    let temp = b;
    b = a;
    a = temp;
}
let nums = [1, 2];
moveZeroes(nums);