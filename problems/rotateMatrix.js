var rotate = function(matrix) {
    
    let n = matrix.length;

    for (let i = 0; i<n-1; i++) {
        for (let j = i+1; j<n; j++) {
            [matrix[i][j], matrix[j][i]] = [matrix[j][i], matrix[i][j]];
        }
    }

    for (let i = 0; i <n; i++) {
        matrix[i].reverse();
    }

    return matrix;

};

let answer = rotate([[1,2,3],[4,5,6],[7,8,9]]);

console.log(answer);