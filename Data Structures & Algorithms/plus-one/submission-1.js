class Solution {
    /**
     * @param {number[]} digits
     * @return {number[]}
     */
    plusOne(digits) {
        for(let i = digits.length-1; i>-1; i--){
            if(digits[i] != 9){
                digits[i] = digits[i]+1
                break
            }else{
                digits[i] = 0;
                if(i == 0){
                    digits = [1,...digits]
                }
            }
        }

        return digits
    }
}
