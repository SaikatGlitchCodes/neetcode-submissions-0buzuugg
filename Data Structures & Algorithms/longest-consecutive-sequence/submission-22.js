class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        let max = 0;
        const set = new Set(nums);
        for(let num of nums){
            let count = 0;
            if(!set.has(num-1)){
                let curr = num;
                while(set.has(curr++)) count++
            }

            max = Math.max(max, count)
        }

        return max;
    }
}
