class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const obj = {};
        const res = []
        for(let str of strs){
            const arr = new Array(26).fill(0);
            for(let char of str){
                arr[char.charCodeAt()-97]++
            }
             const uni = arr.join('#')
                if(obj[uni] != undefined){
                    obj[uni].push(str)
                }else{
                    obj[uni] = [str]
                }
        }
        for(let val of Object.values(obj)){
            res.push(val)
        }
        
        return res
    }
}
