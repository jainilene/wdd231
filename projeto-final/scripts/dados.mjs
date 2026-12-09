export async function carregarDados(arquivo) {
  const resposta = await fetch(new URL(`../dados/${arquivo}`, import.meta.url));
  if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);
  return await resposta.json();
}
