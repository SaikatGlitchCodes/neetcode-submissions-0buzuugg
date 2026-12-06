class Solution {
    maxSlidingWindow(nums, k) {
        const result = [];
        const deque = [];

        let l = 0;

        for (let r = 0; r < nums.length; r++) {

            // New nums[r] makes smaller elements useless
            while (
                deque.length &&
                nums[deque[deque.length - 1]] <= nums[r]
            ) {
                deque.pop();
            }

            // Add current index
            deque.push(r);

            // Remove left element if it has left the window
            if (deque[0] < l) {
                deque.shift();
            }

            // Window has reached size k
            if (r - l + 1 === k) {
                result.push(nums[deque[0]]);

                // Slide window
                l++;
            }
        }

        return result;
    }
}