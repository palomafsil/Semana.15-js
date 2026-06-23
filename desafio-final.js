// Desafio final
// Sistema simples da cantina

// 1.
let produtos = ['Coxinha', 'Pastel', 'Suco', 'Refrigerante', 'Pão de Queijo'];

console.log(produtos);

// 2.
let produtos4 = ['Coxinha', 'Pastel', 'Suco', 'Refrigerante', 'Pão de Queijo'];

for (let i = 0; i < produtos.length; i++) {
    console.log(produtos[i]);
}

// 3.
let produtos3 = ['Coxinha', 'Pastel', 'Suco', 'Refrigerante', 'Pão de Queijo'];
produtos.push('Sanduíche');

console.log(produtos);

// 4.
let produtos2 = ['Coxinha', 'Pastel', 'Suco', 'Refrigerante', 'Pão de Queijo'];
produtos.shift();

console.log(produtos);

// 5.
let produtos1 = ['Coxinha', 'Pastel', 'Suco', 'Refrigerante', 'Pão de Queijo'];
produtos[2] = 'Vitamina';

console.log(produtos);

// 6.
let produtos = ['Pastel', 'Vitamina', 'Refrigerante', 'Pão de Queijo', 'Sanduíche'];

console.log('Lista atualizada de produtos:');

for (let i = 0; i < produtos.length; i++) {
    console.log(produtos[i]);
}

// 7.
let produtos = ['Pastel', 'Vitamina', 'Refrigerante', 'Pão de Queijo', 'Sanduíche'];

console.log('Quantidade final de produtos: ' + produtos.length);

// 8.
let produtos = ['Pastel', 'Vitamina', 'Refrigerante', 'Pão de Queijo', 'Sanduíche'];
let existe = false;

for (let i = 0; i < produtos.length; i++) {
    if (produtos[i] === 'Coxinha') {
        existe = true;
    }
}
console.log(existe);

// 9.
let produtos = ['Pastel', 'Vitamina', 'Refrigerante', 'Pão de Queijo', 'Sanduíche'];

if (produtos.includes('Coxinha')) {
    console.log('Produto encontrado!');
} else {
    console.log('Produto não encontrado!');
}
