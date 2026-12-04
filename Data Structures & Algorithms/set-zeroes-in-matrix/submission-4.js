class Solution {
    /**
     * @param {number[][]} matrix
     * @return {void}
     */
    setZeroes(matrix) {
        const row = matrix.length;
        const col = matrix[0].length;
        let rowZero = false;

        for(let r=0; r<row; r++){
            for(let c=0; c<col; c++){
                if(matrix[r][c] == 0){
                    matrix[0][c] = 0
                    if(r>0){
                        matrix[r][0] = 0;
                    }else{
                        rowZero = true
                    }
                }
            }
        }

        for (let r = 1; r < row; r++) {
            for (let c = 1; c < col; c++) {
                if (matrix[0][c] == 0 || matrix[r][0] == 0) {
                    matrix[r][c] = 0;
                }
            }
        }

        if (matrix[0][0] == 0) {
            for (let r = 0; r < row; r++) {
                matrix[r][0] = 0;
            }
        }

        if(rowZero){
            for(let c = 0; c < col; c++){
                matrix[0][c] = 0
            }
        }
    }
}
