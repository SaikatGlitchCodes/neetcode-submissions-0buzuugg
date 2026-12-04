class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let obj = {};
        for(let i=0; i<nums.length; i++){
            const new_target = target - nums[i];
            if(obj[new_target] != undefined){
                return [obj[new_target], i];
            }
            obj[nums[i]] = i
        }

    }
}
