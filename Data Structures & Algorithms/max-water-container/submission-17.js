class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let l = 0;
        let r = heights.length-1;
        let maxArea = 0;
        while(l<r){
            const height = Math.min(heights[l], heights[r]);
            maxArea = Math.max( height*(r-l), maxArea);
            if(heights[l] < heights[r]) l++
            else r--
        }

        return maxArea;
    }
}
