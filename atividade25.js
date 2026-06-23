// 25.
let tarefas = [
    'Estudar JavaScript',
    'Fazer exercícios',
    'Ler um livro',
    'Organizar o material',
    'Praticar programação',
];

console.log('Lista de tarefas:');

for (let i = 0; i < tarefas.length; i++) {
    console.log(i + 1 + '. ' + tarefas[i]);
}

tarefas.push('Revisar a matéria');

console.log('\nLista atualizada:');

for (let i = 0; i < tarefas.length; i++) {
    console.log(i + 1 + '. ' + tarefas[i]);
}
