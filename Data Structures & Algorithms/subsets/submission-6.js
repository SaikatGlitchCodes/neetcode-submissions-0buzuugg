class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    subsets(nums) {
        const res = [];
        function dfs(i, arr){
            if(i == nums.length){
                res.push([...arr]);
                return
            }

            arr.push(nums[i]);
            dfs(i+1, arr)

            arr.pop()
            dfs(i+1, arr)

        }
        dfs(0, [])
        return res
    }
}
