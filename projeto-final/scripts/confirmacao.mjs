const params = new URLSearchParams(location.search);
const lista = document.querySelector('#dados');
const campos = { nome: 'Nome', idade: 'Idade', serie: 'Série escolar', dispositivo: 'Dispositivo', regras: 'Regras', data: 'Data e hora' };
for (const [chave, rotulo] of Object.entries(campos)) { const valor = params.get(chave); if (!valor) continue; const dt = document.createElement('dt'); const dd = document.createElement('dd'); dt.textContent = rotulo; dd.textContent = chave === 'data' && !isNaN(Date.parse(valor)) ? new Date(valor).toLocaleString('pt-BR') : valor; lista.append(dt, dd); }
if (!lista.children.length) lista.textContent = 'Nenhum dado recebido.';
