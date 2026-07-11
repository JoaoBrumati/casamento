// ════════════════════════════════════════════════════════════
// utils.js — Funções utilitárias usadas em vários módulos
// ════════════════════════════════════════════════════════════

// Evita XSS ao inserir nome/mensagem digitados pelos convidados
function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function formatarDataRecado(isoString) {
  const data = new Date(isoString);
  const dataStr = data.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
  const horaStr = data.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  return `${dataStr} às ${horaStr}`;
}

function parsePrecoBRL(precoStr) {
  // Converte "R$ 150,00" em 150.00
  const limpo = precoStr.replace('R$', '').trim().replace(/\./g, '').replace(',', '.');
  const valor = parseFloat(limpo);
  return isNaN(valor) ? null : valor;
}
