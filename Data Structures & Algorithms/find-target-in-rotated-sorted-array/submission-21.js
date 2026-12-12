class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        let l = 0;
        let r = nums.length - 1;

        while (l <= r) {
            let mid = Math.floor(l + (r - l) / 2);

            if (nums[mid] === target) return mid;

            // Check if the left half [l..mid] is sorted
            if (nums[l] <= nums[mid]) {
                if (nums[l] <= target && target < nums[mid]) {
                    r = mid - 1; // Target is in the sorted left half
                } else {
                    l = mid + 1; // Target must be in the right half
                }
            } else {
                // Otherwise, the right half [mid..r] is sorted
                if (nums[mid] < target && target <= nums[r]) {
                    l = mid + 1; // Target is in the sorted right half
                } else {
                    r = mid - 1; // Target must be in the left half
                }
            }
        }

        return -1;
    }
}
