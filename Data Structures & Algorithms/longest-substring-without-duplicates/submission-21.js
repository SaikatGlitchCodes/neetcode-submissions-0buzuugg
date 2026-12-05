class Solution {
    /**
     * @param {string} s
     * @return {number}
     * s="eabcabcbb"
     */
    lengthOfLongestSubstring(s) {
        if(!s.length) return 0
        let l = 0;
        let r = 0;
        let maxLen = 0;
        let set = new Set();
        while(r<s.length){
            while(set.has(s[r])){
                set.delete(s[l++])
            }
            maxLen = Math.max(maxLen, r-l)
            set.add(s[r])
            r++       
        }

        return maxLen+1
    }
}
