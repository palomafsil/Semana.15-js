//19.
let numbers = [12, 45, 8, 67, 23, 34];
let menor = numbers[0];

for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] < menor) {
        menor = numbers[i];
    }
}
console.log('O menor número é: ' + menor);
