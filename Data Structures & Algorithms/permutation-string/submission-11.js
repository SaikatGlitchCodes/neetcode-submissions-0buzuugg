class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
        const s1Map = new Array(26).fill(0);
        const s2Map = new Array(26).fill(0);

        for(let i=0; i<s1.length; i++){
            s1Map[s1.charCodeAt(i)-97]++
            s2Map[s2.charCodeAt(i)-97]++
        }

        
        let l = 0;
        for(let r= s1.length; r<s2.length; r++){
            if(s1Map.join('*') == s2Map.join('*')) return true;
            s2Map[s2.charCodeAt(r)-97]++
            s2Map[s2.charCodeAt(l)-97]--
            l++
        }
        return s1Map.join('*') === s2Map.join('*');
    }
}
