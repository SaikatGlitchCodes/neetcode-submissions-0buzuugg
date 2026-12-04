class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let l = 0;
        let r = s.length-1;
        const isAlphabet = (str) => /^[a-zA-Z0-9]+$/.test(str);
        while(l < r){
            while(!isAlphabet(s[l]) && l<r) l++
            while(!isAlphabet(s[r]) && l<r) r--

            if(s[l].toLowerCase() != s[r].toLowerCase()) return false
            l++;
            r--;
        }
        return true
    }
}
