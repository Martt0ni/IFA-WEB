// Selecionando os elementos do HTML
const inputDescricao = document.getElementById('descricao');
const inputValor = document.getElementById('valor');
const btnAdicionar = document.getElementById('btn-adicionar');
const spanTotal = document.getElementById('total-valor');

// Variável para armazenar o total acumulado
let totalAcumulado = 0;

// Função para adicionar gasto
function adicionarGasto() {
    // Pegando os valores dos inputs
    const descricao = inputDescricao.value;
    const valor = parseFloat(inputValor.value);

    // Validação: Verifica se descrição está vazia OU valor é inválido
    if (descricao.trim() === "" || isNaN(valor) || valor <= 0) {
        alert("Erro: Por favor, informe uma descrição válida e um valor maior que zero.");
        return; // Para a execução da função aqui
    }

    // Somar ao total
    totalAcumulado += valor;

    // Atualizar o texto do total na tela
    spanTotal.innerText = totalAcumulado.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

    // Limpar os campos
    inputDescricao.value = "";
    inputValor.value = "";

    // Colocar o foco de volta no campo de descrição
    inputDescricao.focus();
}

btnAdicionar.addEventListener('click', adicionarGasto);
