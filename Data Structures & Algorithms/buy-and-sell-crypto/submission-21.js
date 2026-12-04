class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let diff = 0;
        let minFar = prices[0];

        for(let price of prices){
            minFar = Math.min(price, minFar);
            diff = Math.max(diff, price - minFar)
        }

        return diff
    }
}
