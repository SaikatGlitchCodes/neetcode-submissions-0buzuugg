class Solution {
    /**
     * @param {number[]} candidates
     * @param {number} target
     * @return {number[][]}
     */
    combinationSum2(candidates, target) {
        let res = []
        candidates.sort((a,b)=> a-b);
        function dfs(i, sum, curr){
            if(sum == target){
                res.push([...curr]);
                return;
            }
            for(let j=i; j<candidates.length; j++){
                if( j>i && candidates[j] == candidates[j-1]) continue;
                if( sum + candidates[j] > target) break;
                curr.push(candidates[j])
                dfs(j+1, sum+candidates[j], curr)

                curr.pop()
            }
        }
        dfs(0, 0, [])
        return res
    }
}
