class Solution {
    /**
     * @param {number} x
     * @param {number} n
     * @return {number}
     */
    myPow(x, n) {
        if(n == 0) return 1;
        let N = n;
        if(N < 0){
            x = 1/x
            N = -N
        }
        let result = 1;
        let current = x;

        while(N> 0){
            if(N % 2== 1){
                result *= current;
            }
            current *= current;
            N = Math.floor(N/2);
        }
        return result
    }

}
