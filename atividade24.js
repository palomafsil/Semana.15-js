// 24.
let notas = [8, 6, 7, 9, 5, 10];
let quantidadeBoas = 0;

for (let i = 0; i < notas.length; i++) {
    if (notas[i] >= 7) {
        quantidadeBoas++;
    }
}
console.log('Quantidade de notas boas: ' + quantidadeBoas);
