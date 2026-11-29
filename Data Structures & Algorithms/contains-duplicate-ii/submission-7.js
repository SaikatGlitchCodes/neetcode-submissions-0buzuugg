class Solution {
    containsNearbyDuplicate(nums, k) {
        const map = {};

        for (let i = 0; i < nums.length; i++) {
            const v = nums[i];

            if (map[v] !== undefined) {
                if (i - map[v] <= k) {
                    return true;
                }
            }

            map[v] = i;
        }

        return false;
    }
}