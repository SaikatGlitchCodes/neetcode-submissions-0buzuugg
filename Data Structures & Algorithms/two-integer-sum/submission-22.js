class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let obj = new Map();
        for(let i=0; i<nums.length; i++){
            const new_target = target - nums[i];
            if(obj.has(new_target)){
                return [obj.get(new_target), i];
            }
            obj.set(nums[i], i)
        }

    }
}
