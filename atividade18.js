//18.
let numbers = [12, 45, 8, 67, 23, 34];
let maior = numbers[0];

for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > maior) {
        maior = numbers[i];
    }
}
console.log('O maior número é: ' + maior);
