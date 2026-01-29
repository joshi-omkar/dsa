var findMaxConsecutiveOnes = function(nums) {
    
    let maxConsecutiveOnes = 0;
    let consecutiveOnes = 0;
    for(let i = 0; i < nums.length; i++) {
        if(nums[i] !== 1) {
            if(maxConsecutiveOnes < consecutiveOnes) {
                maxConsecutiveOnes = consecutiveOnes;
            }
            consecutiveOnes = 0;
        } else {
            consecutiveOnes++;
            if(maxConsecutiveOnes < consecutiveOnes) {
                maxConsecutiveOnes = consecutiveOnes;
            }
        }
    }
    return maxConsecutiveOnes;
};


let nums = [0];

let answer = findMaxConsecutiveOnes(nums);

console.log(answer);