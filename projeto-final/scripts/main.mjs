const menu = document.querySelector('#menu');
const nav = document.querySelector('#nav');
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
});
document.querySelector('#ano').textContent = new Date().getFullYear();
document.querySelector('#modificado').textContent = `Última modificação: ${document.lastModified}`;
// Insira aqui a URL pública do vídeo depois de gravá-lo.
const videoUrl = '';
if (videoUrl) { const a = document.createElement('a'); a.href = videoUrl; a.textContent = 'Vídeo demonstrativo'; document.querySelector('#video').replaceChildren(a); }
