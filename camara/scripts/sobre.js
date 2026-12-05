import { locais } from '../dados/locais.mjs';
const lista = document.querySelector('#locais');
const dialogo = document.querySelector('#detalhes-local');
locais.forEach(local => {
    const cartao = document.createElement('article');
    cartao.className = 'cartao-local';
    const titulo = document.createElement('h2');
    titulo.textContent = local.nome;
    const figura = document.createElement('figure');
    const imagem = document.createElement('img');
    imagem.src = `images/${local.imagem}`;
    imagem.alt = local.nome;
    imagem.width = 300;
    imagem.height = 200;
    imagem.loading = 'lazy';
    figura.append(imagem);
    const endereco = document.createElement('address');
    endereco.textContent = local.endereco;
    const descricao = document.createElement('p');
    descricao.textContent = local.descricao;
    const botao = document.createElement('button');
    botao.type = 'button';
    botao.textContent = 'Saiba mais';
    botao.setAttribute('aria-label', `Saiba mais sobre ${local.nome}`);
    botao.addEventListener('click', () => {
        dialogo.querySelector('h2').textContent = local.nome;
        dialogo.querySelector('p').textContent = local.detalhes;
        dialogo.showModal();
    });
    cartao.append(titulo, figura, endereco, descricao, botao);
    lista.append(cartao);
});
const agora = Date.now();
const chave = 'camara-ultima-visita-sobre';
let mensagem = 'Boas-vindas! Entre em contato conosco caso tenha alguma dúvida.';
try {
    const anterior = Number(localStorage.getItem(chave));
    if (anterior > 0 && anterior <= agora) {
        const dias = Math.floor((agora - anterior) / 86400000);
        mensagem = dias === 0 ? 'Já voltou? Que legal!' : `Seu último acesso foi há ${dias} ${dias === 1 ? 'dia' : 'dias'}.`;
    }
    localStorage.setItem(chave, String(agora));
} catch { /* A página continua funcionando sem armazenamento. */ }
document.querySelector('#mensagem-visita').textContent = mensagem;
const menu = document.querySelector('.hamburguer');
const nav = document.querySelector('.navegacao');
menu.addEventListener('click', () => {
    const aberto = nav.classList.toggle('show');
    menu.classList.toggle('show', aberto);
    menu.setAttribute('aria-expanded', String(aberto));
});
document.querySelector('#ano').textContent = new Date().getFullYear();
document.querySelector('#ultima-modificacao').textContent = document.lastModified;
