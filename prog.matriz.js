let mat4 = []

for (let i = 0; i < 5; i++) {
    mat4[i] = []
    for (let j = 0; j < 5; j++) {
        if (j % 2 === 1) { // coluna ímpar
            mat4[i][j] = 3
        } else { // coluna par
            mat4[i][j] = 5
        }
    }
}

console.table(mat4)

console.log('-----------------')

function somaMatriz(mat5) {
    let soma = 0
    for (let i = 0; i < mat5.length; i++) {
        for (let j = 0; j < mat5.length; j++) {
            soma += mat5[i][j]
        }
    }
    return soma
}

let mat5 = []

for (let i = 0; i < 5; i++) {
    mat5[i] = []
    for (let j = 0; j < 5; j++) {
        if (i % 2 === 0) { // coluna par
            mat5[i][j] = 7
        } else { // coluna ímpar
            mat5[i][j] = 3
        }
    }
}

console.table(mat5)
console.log("Soma dos elementos:", somaMatriz(mat5))