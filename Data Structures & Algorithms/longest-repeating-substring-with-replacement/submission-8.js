class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) {
        const freq = new Map();
        let res = 0
        let l = 0, maxF = 0;
        for(let r=0; r<s.length; r++){
            freq.set(s[r], (freq.get(s[r])||0)+1);
            maxF = Math.max(freq.get(s[r]), maxF);

            while(r-l+1 - maxF > k){
                freq.set(s[l], freq.get(s[l]) -1);
                l++
            }
            res = Math.max(res, r-l+1)
        }

        return res;
    }
}
