/**
 * @param {number[][]} matrix
 * @return {void} Do not return anything, modify matrix in-place instead.
 */
var setZeroes = function (matrix) {

    let m = matrix.length;
    let n = matrix[0].length;

    // let row = new Array(n, 1); 

    // let col = new Array(m, 1);

    // for (let i = 0; i < m; i++) {
    //     for (let j = 0; j < n; j++) {

    //         if (matrix[i][j] === 0) {
    //             col[i] = 0;
    //             row[j] = 0;
    //         }

    //     }
    // }

    // for (let i = 0; i < m; i++) {
    //     for (let j = 0; j < n; j++) {

    //         if (col[i] === 0 || row[j] === 0) {
    //             matrix[i][j] = 0;
    //         }
    //     }
    // }

    let col0 = 1;

    for (let i = 0; i<m; i++) {
        for (let j = 0; j<n; j++) {

            if (matrix[i][j] === 0) {
                matrix[i][0] = 0;
                if (j !== 0) {
                    matrix[0][j] = 0;
                } else {
                    col0 = 0;
                }
            }

        }
    }

    for (let i = 1; i < m; i++) {
        for (let j = 1; j<n; j++){
            if (matrix[i][0] === 0 || matrix[0][j] === 0) {
                matrix[i][j] = 0;
            }
        }
    }

    if (matrix[0][0] === 0) {
        for (let j = 0; j<n; j++) {
            matrix[0][j] = 0
        }
    }

    if (col0 === 0) {
        for (let i = 0; i<m; i++) {
            matrix[i][0] = 0;
        }
    }



    return matrix;

};

let answer = setZeroes([[0,1,2,0],[3,4,5,2],[1,3,1,5]]);

console.log(answer);