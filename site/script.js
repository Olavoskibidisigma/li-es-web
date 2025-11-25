// Seleção de elementos
const inputItem = document.getElementById('novoItem');
const btnAdicionar = document.getElementById('btnAdicionar');
const listaItens = document.getElementById('listaItens');

// Carregar itens salvos ao iniciar
document.addEventListener('DOMContentLoaded', carregarItens);

// Adicionar item ao clicar no botão ou pressionar Enter
btnAdicionar.addEventListener('click', adicionarItem);
inputItem.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') adicionarItem();
});

function adicionarItem() {
    const texto = inputItem.value.trim();
    
    if (texto === '') {
        alert('Digite algo para adicionar!');
        return;
    }

    criarItemNaLista(texto, false);
    salvarItens();
    inputItem.value = '';
    inputItem.focus();
}

function criarItemNaLista(texto, comprado = false) {
    const li = document.createElement('li');
    li.classList.add('item');
    if (comprado) li.classList.add('comprado');

    li.innerHTML = `
        <span>${texto}</span>
        <button title="Remover">✕</button>
    `;

    // Marcar como comprado
    li.querySelector('span').addEventListener('click', () => {
        li.classList.toggle('comprado');
        salvarItens();
    });

    // Remover item
    li.querySelector('button').addEventListener('click', () => {
        li.remove();
        salvarItens();
    });

    listaItens.appendChild(li);
}

// Salvar no localStorage
function salvarItens() {
    const itens = [];
    document.querySelectorAll('#listaItens .item').forEach(item => {
        const texto = item.querySelector('span').textContent;
        const comprado = item.classList.contains('comprado');
        itens.push({ texto, comprado });
    });
    localStorage.setItem('listaCompras', JSON.stringify(itens));
}

// Carregar itens salvos
function carregarItens() {
    const dados = localStorage.getItem('listaCompras');
    if (dados) {
        const itens = JSON.parse(dados);
        itens.forEach(item => criarItemNaLista(item.texto, item.comprado));
    }
}