class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures) {
        const res = new Array(temperatures.length).fill(0);
        const stack = [];
        let r = 0;
        while(r< temperatures.length){
            while( stack.length > 0 && temperatures[r] > temperatures[stack[stack.length-1]] ){
                res[stack[stack.length-1]] = r - stack.pop()
            }
            stack.push(r);
            r++
        }

        return res;
    }
}
