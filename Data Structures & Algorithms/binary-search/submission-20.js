class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        let l = 0;
        let r = nums.length;
        while(l<r){
            let mid = Math.floor(l + ((r-l) / 2));
            if(nums[mid] > target){
                r = mid
            }else if(nums[mid] < target){
                l = mid+1
            }else return mid
        }
        return -1
    }
}
