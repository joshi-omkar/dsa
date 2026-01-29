var maxProfit = function(prices) {
    let min = Infinity;
    let minIndex = Infinity;
    let maxAfterMin = 0;

    for (let i = 0; i<prices.length; i++) {
        if (prices[i] < min) {
            min = prices[i];
            minIndex = i;
        } else {
            maxAfterMin = Math.max(maxAfterMin, prices[i]-min)
        }
    }

    return maxAfterMin;
};

let nums = [2,4,1];

let answer = maxProfit(nums);

console.log(answer);