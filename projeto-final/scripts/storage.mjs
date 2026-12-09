const chave = 'mentes-brilhantes-progresso';
export function novoProgresso() { return { estudadas: [], total: 0, acertos: 0 }; }
export function lerProgresso() { try { return JSON.parse(localStorage.getItem(chave)) || novoProgresso(); } catch { return novoProgresso(); } }
export function salvarProgresso(dados) { try { localStorage.setItem(chave, JSON.stringify(dados)); return true; } catch { return false; } }
