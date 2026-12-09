import { carregarDados } from './dados.mjs';
async function iniciar() {
  try {
    const eventos = await carregarDados('eventos.json');
    document.querySelector('#eventos').innerHTML = eventos.map(e => `<article><h3>${e.titulo}</h3><p>${e.descricao}</p></article>`).join('');
  } catch (erro) { document.querySelector('#eventos-status').textContent = 'Não foi possível carregar os temas.'; console.error(erro); }
}
iniciar();
