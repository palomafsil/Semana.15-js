// 20.
let numbers = [2, 5, 8, 11, 14, 17, 20, 24];
let quantidadePares = 0;

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
        quantidadePares++;
    }
}
console.log('Quantidade de números pares: ' + quantidadePares);
