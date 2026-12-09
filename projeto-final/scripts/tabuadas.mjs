import { carregarDados } from './dados.mjs';
import { lerProgresso, salvarProgresso, novoProgresso } from './storage.mjs';
const $ = seletor => document.querySelector(seletor);
let dados = [], atual, progresso = lerProgresso(), pergunta, respondida = false;
const modal = $('#modal');
function renderizar() {
  const filtro = $('#filtro').value;
  const itens = dados.filter(t => filtro === 'todos' || t.nivel === filtro);
  $('#tabuadas').innerHTML = itens.map(t => `<article><h3>${t.titulo}</h3><p>Nível: ${t.nivel}</p><p>${t.quantidade} operações</p><p>${t.descricao}</p><p>${progresso.estudadas.includes(t.numero) ? 'Estudada' : 'Ainda não estudada'}</p><button class="button" data-numero="${t.numero}">Estudar tabuada ${t.numero}</button></article>`).join('');
  $('#status').textContent = `${itens.length} tabuadas disponíveis.`;
}
async function iniciar() { try { dados = await carregarDados('tabuadas.json'); renderizar(); } catch (erro) { $('#status').textContent = 'Erro ao carregar tabuadas. Recarregue a página.'; console.error(erro); } }
$('#filtro').addEventListener('change', renderizar);
$('#tabuadas').addEventListener('click', evento => {
  const botao = evento.target.closest('button[data-numero]'); if (!botao) return;
  atual = dados.find(t => t.numero === Number(botao.dataset.numero));
  $('#modal-titulo').textContent = atual.titulo;
  $('#operacoes').innerHTML = atual.operacoes.map(o => `<p>${atual.numero} × ${o.fator} = ${o.resultado}</p>`).join('');
  modal.showModal();
});
function atualizarProgresso() { const taxa = progresso.total ? Math.round(100 * progresso.acertos / progresso.total) : 0; $('#progresso').textContent = `${progresso.estudadas.length}/15 tabuadas estudadas · ${progresso.total} respostas · ${progresso.acertos} acertos · ${taxa}% de precisão`; }
function persistir() { atualizarProgresso(); if (!salvarProgresso(progresso)) $('#progresso').textContent += ' — armazenamento indisponível.'; }
$('#estudada').addEventListener('click', () => { if (!progresso.estudadas.includes(atual.numero)) progresso.estudadas.push(atual.numero); modal.close(); persistir(); renderizar(); });
function novaPergunta() { const min = { Básico: 1, Intermediário: 6, Avançado: 11 }[$('#nivel').value]; pergunta = [min + Math.floor(Math.random() * 5), 1 + Math.floor(Math.random() * 10)]; $('#pergunta').textContent = `${pergunta[0]} × ${pergunta[1]} = ?`; $('#resposta').value = ''; $('#resposta').disabled = false; $('#verificar').disabled = false; $('#proxima').disabled = true; $('#feedback').textContent = ''; respondida = false; }
$('#quiz').addEventListener('submit', e => { e.preventDefault(); if (respondida) return; respondida = true; const correta = pergunta[0] * pergunta[1]; const acertou = Number($('#resposta').value) === correta; progresso.total++; if (acertou) progresso.acertos++; $('#feedback').textContent = acertou ? 'Parabéns! Você acertou.' : `A resposta correta é ${correta}. Continue praticando!`; $('#resposta').disabled = true; $('#verificar').disabled = true; $('#proxima').disabled = false; persistir(); });
$('#nivel').addEventListener('change', novaPergunta);
$('#proxima').addEventListener('click', () => { novaPergunta(); $('#resposta').focus(); });
$('#limpar').addEventListener('click', () => { if (confirm('Deseja apagar seu progresso?')) { progresso = novoProgresso(); persistir(); renderizar(); } });
atualizarProgresso(); novaPergunta(); iniciar();
