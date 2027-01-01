class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    permute(nums) {
        let res = [];
        const used = new Set();
        function dfs(curr){
            if(curr.length == nums.length){
                res.push([...curr]);
                return
            }
            for(let i=0; i<nums.length; i++){
                if(used.has(i)) continue;
                curr.push(nums[i]);
                used.add(i)
                dfs(curr)
                curr.pop();
                used.delete(i)
            }
        }
        dfs([])
        return res;
    }
}
