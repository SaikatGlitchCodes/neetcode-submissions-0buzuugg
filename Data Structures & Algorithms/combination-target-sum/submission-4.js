class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[][]}
     */
    combinationSum(nums, target) {
        let res = [];
        nums.sort((a,b)=> a-b);

        function recurr(sum,i, curr){
            if(sum == target){
                res.push([...curr]);
                return
            }
            for(let j=i; j < nums.length; j++){
                if(sum + nums[j] > target) return
                curr.push(nums[j]);
                recurr(sum + nums[j], j, curr);
                curr.pop()
            }

        }
        recurr(0,0, []);

        return res
    }
}
