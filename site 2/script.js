const inputItem = document.getElementById('novoItem');
const btnAdicionar = document.getElementById('btnAdicionar');
const listaItens = document.getElementById('listaItens');
const totalItensSpan = document.getElementById('totalItens');
const itensCompradosSpan = document.getElementById('itensComprados');

document.addEventListener('DOMContentLoaded', carregarItens);
btnAdicionar.addEventListener('click', adicionarItem);
inputItem.addEventListener('keypress', e => e.key === 'Enter' && adicionarItem());

function adicionarItem() {
  const texto = inputItem.value.trim();
  if (!texto) return alert('Digite um item!');

  criarItem(texto, false);
  inputItem.value = '';
  inputItem.focus();
  salvarItens();
  atualizarContadores();
}

function criarItem(texto, comprado = false) {
  const li = document.createElement('li');
  li.classList.add('item');
  if (comprado) li.classList.add('comprado');

  li.innerHTML = `
    <span>${texto}</span>
    <button class="btn-editar" title="Editar"><i class="fas fa-edit"></i></button>
    <button class="btn-excluir" title="Excluir"><i class="fas fa-trash"></i></button>
  `;

  // Marcar como comprado
  li.querySelector('span').addEventListener('click', () => {
    li.classList.toggle('comprado');
    salvarItens();
    atualizarContadores();
  });

  // Editar item
  li.querySelector('.btn-editar').addEventListener('click', () => {
    const span = li.querySelector('span');
    const textoAtual = span.textContent;

    const inputEdit = document.createElement('input');
    inputEdit.type = 'text';
    inputEdit.value = textoAtual;
    inputEdit.className = 'edit-input';

    span.replaceWith(inputEdit);
    inputEdit.focus();
    inputEdit.select();

    const salvarEdicao = () => {
      const novoTexto = inputEdit.value.trim() || textoAtual;
      const novoSpan = document.createElement('span');
      novoSpan.textContent = novoTexto;
      
      inputEdit.replaceWith(novoSpan);
      
      // Re-adicionar evento de marcar como comprado
      novoSpan.addEventListener('click', () => {
        li.classList.toggle('comprado');
        salvarItens();
        atualizarContadores();
      });
      
      salvarItens();
    };

    inputEdit.addEventListener('blur', salvarEdicao);
    inputEdit.addEventListener('keypress', e => e.key === 'Enter' && salvarEdicao());
  });

  // Excluir item
  li.querySelector('.btn-excluir').addEventListener('click', () => {
    li.style.animation = 'slideIn 0.4s reverse';
    setTimeout(() => {
      li.remove();
      salvarItens();
      atualizarContadores();
    }, 300);
  });

  listaItens.appendChild(li);
}

function salvarItens() {
  const itens = [];
  document.querySelectorAll('#listaItens .item').forEach(item => {
    const texto = item.querySelector('span')?.textContent || 
                  item.querySelector('input')?.value || '';
    const comprado = item.classList.contains('comprado');
    itens.push({ texto, comprado });
  });
  localStorage.setItem('listaComprasPro', JSON.stringify(itens));
}

function carregarItens() {
  const dados = localStorage.getItem('listaComprasPro');
  if (dados) {
    JSON.parse(dados).forEach(item => criarItem(item.texto, item.comprado));
  }
  atualizarContadores();
}

function atualizarContadores() {
  const total = document.querySelectorAll('#listaItens .item').length;
  const comprados = document.querySelectorAll('#listaItens .item.comprado').length;
  totalItensSpan.textContent = total;
  itensCompradosSpan.textContent = comprados;
}