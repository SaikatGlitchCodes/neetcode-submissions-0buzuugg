class Solution {
    minWindow(s, t) {
        if (s.length < t.length) return "";

        const freq = new Array(128).fill(0);

        for (const char of t) {
            freq[char.charCodeAt(0)]++;
        }

        let need = t.length;

        let l = 0;

        let minLen = Infinity;
        let start = 0;

        for (let r = 0; r < s.length; r++) {

            // ADD s[r] to window
            const rightIndex = s.charCodeAt(r);

            if (freq[rightIndex] > 0) {
                need--;
            }

            freq[rightIndex]--;

            // Window contains everything we need
            while (need === 0) {

                // Record minimum window
                if (r - l + 1 < minLen) {
                    minLen = r - l + 1;
                    start = l;
                }

                // REMOVE s[l] from window
                const leftIndex = s.charCodeAt(l);

                freq[leftIndex]++;

                // Removing this character made
                // the window invalid
                if (freq[leftIndex] > 0) {
                    need++;
                }

                l++;
            }
        }

        return minLen === Infinity
            ? ""
            : s.slice(start, start + minLen);
    }
}