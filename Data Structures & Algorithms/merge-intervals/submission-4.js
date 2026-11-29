class Solution {
    merge(intervals) {
        if (intervals.length <= 1) {
            return intervals;
        }

        intervals.sort((a, b) => a[0] - b[0]);

        const res = [intervals[0]];

        for (let i = 1; i < intervals.length; i++) {
            const current = intervals[i];
            const last = res[res.length - 1];

            if (current[0] <= last[1]) {
                last[1] = Math.max(last[1], current[1]);
            } else {
                res.push(current);
            }
        }

        return res;
    }
}