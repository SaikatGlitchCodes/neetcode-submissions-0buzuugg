class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix, target) {
        let r = matrix[0].length -1;
        let l = 0;

        const row = matrix.find(v => v[0] <= target && target <= v[v.length - 1]);
        if (!row) return false;
        while(l <= r){
            let mid = Math.floor(l + ((r-l)/2));
            if(row[mid] > target){
                r = mid - 1
            }else if(row[mid] < target){
                l = mid + 1
            }else{
                return true
            }
        }  

        return false
    }
}
