// 23.
let notas = [7, 8, 6, 9, 5];
let existeNotaBaixa = false;

for (let i = 0; i < notas.length; i++) {
    if (notas[i] < 6) {
        existeNotaBaixa = true;
    }
}

if (existeNotaBaixa) {
    console.log('Existe nota abaixo da média.');
} else {
    console.log('Todas as notas estão boas.');
}
