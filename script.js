// ════════════════════════════════
// SUPABASE — CONFIGURAÇÃO
// Cole sua URL e chave anon aqui
// ════════════════════════════════
const SUPABASE_URL    = 'https://gfdqntrxcqedisdjmndm.supabase.co';         // ← ex: https://abcdef.supabase.co
const SUPABASE_ANON   = 'sb_publishable_NPwfBjfEsUlD2xBZo6fvvA_TwRFg-QG';  // ← chave longa da aba API

async function buscarNomesConfirmados() {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/presencas?select=nome,acompanhantes`, {
      headers: {
        'apikey': SUPABASE_ANON,
        'Authorization': `Bearer ${SUPABASE_ANON}`
      }
    });
    const body = await res.json();
    console.log('[Supabase] status:', res.status, '| resposta:', body);
    if (!res.ok) {
      console.warn('[Supabase] SELECT bloqueado — verifique RLS policy para SELECT');
      return new Set();
    }
    const confirmados = new Set();
    body.forEach(row => {
      confirmados.add(row.nome);
      if (Array.isArray(row.acompanhantes)) {
        row.acompanhantes.forEach(n => confirmados.add(n));
      }
    });
    console.log('[Supabase] Nomes já confirmados:', [...confirmados]);
    return confirmados;
  } catch(e) {
    console.error('[Supabase] Erro ao buscar confirmados:', e);
    return new Set();
  }
}

async function salvarPresenca(payload) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/presencas`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'apikey': SUPABASE_ANON,
      'Authorization': `Bearer ${SUPABASE_ANON}`,
      'Prefer': 'return=minimal'
    },
    body: JSON.stringify(payload)
  });
  if (!res.ok) {
    const errText = await res.text();
    console.error('Supabase error:', res.status, errText);
    throw new Error(`${res.status}: ${errText}`);
  }
}

// ════════════════════════════════
// LISTA DE CONVIDADOS
// Adicione ou remova nomes aqui
// ════════════════════════════════
const CONVIDADOS = [
  'MONICA SILVA',
'LUCAS SILVA',
'SILVIO SANTOS',
'MARIA DA SILVA',
'AIRTON MACEDO',
'MARA MACEDO',
'MILENE CONCEIÇÃO',
'RODRIGO CONCEIÇÃO',
'RODRIGO JUNIO CONCEIÇÃO',
'VICTOR GABRIEL CONCEIÇÃO',
'MANUELLA VITÓRIA CONCEIÇÃO',
'RITA PERES',
'MARCIA RODRIGUES',
'BRUNO PERES',
'ISABELLA MORENTE',
'FATIMA RODRIGUES',
'ELIZABETH LIMA',
'DAYANE CRUZ',
'ALAN MENDES',
'LINDA MENDES',
'AMANDA MENDES',
'VALQUIRIA CARÃO',
'JOÃO ARAUJO',
'MANUELA CARÃO',
'LUIZA CARÃO',
'CELILIA CARÃO',
'SABRINY SANTOS',
'LUCIMAURO CAMPOS',
'JULIA SANTOS',
'HELOISA CAMPOS',
'ELAINE RODRIGUES',
'LUISA RODRIGUES',
'RICHARD MALAFAIA',
'SONIA SILVA',
'SILVINHA SOUZA',
'GUILHERME HENRIQUE',
'KALIL HENRIQUE',
'ALINE GUIMARÃES',
'LUCIA GUIMARAES',
'ISABEL PLATERO',
'RAPHAEL ROQUE',
'GABRIEL RODRIGUES',
'BRUNA LAUANE',
'NICOLE BERNAVA',
'MICHELLI LINS',
'SHIRLEY MOURA',
'VICTOR',
'BRENDA ALMEIDA',
'GUILHERME CARDOSO',
'ARIELE',
'DIEGO',
'ANTONIO BERNARDO',
'TIA NIDA',
'TIO NEY',
'BETINHA',
'ISABEL DE JESUS',
'JAIR BRUMATI',
'LORENZO BRUMATI',
'CLAUDEMIR BRUMATI',
'MARIA EDLEUZA',
'LAURA BRUMATI',
'SOFIA BRUMATI',
'EBERSON BRUMATI',
'KELLY GOMES',
'DANIEL MONTEIRO',
'MARCELO CARLOS',
'CAROLINE DA SILVA',
'HEITOR FILHO DO MARCELO',
'MARCELA SANTOS DE JESUS',
'CIBELE SILVA',
'HENDEL VINICIUS',
'VINICIUS PEREIRA',
'EDUARDA BANDEIRA',
'TAMIRIS REGINA',
'LUIZ JUNIOR',
'HELOISA REGINA',
'DURVAL OLIVEIRA',
'INGRID DIAS ',
'DAVI KRABBE',
'GEOVANNA KRABBE',
'GUILHERME OLIVEIRA',
'RAFAEL VIEIRA',
'MARIA EDUARDA PUDDO',
];

// ════════════════════════════════
// DADOS — PRESENTES
// ════════════════════════════════
const gifts = [
  {
    name: 'Remédio para a ressaca do noivo',
    desc: 'Ajude o noivo a se recuperar dos brindes! Um kit completo para o dia seguinte.',
    price: 'R$ 50,00',
    img: './img/remedio.png',
    qrCode: './img/qr_50.jpg'
  },
  {
    name: 'Chocolate semanal para a noiva',
    desc: 'Para a noiva nunca perder a doçura. Um estoque de chocolate para todo o ano.',
    price: 'R$ 100,00',
    img: './img/chocolate.png',
    qrCode: './img/qr_100.png'
  },
  {
    name: 'Primeiro jantar dos noivos',
    desc: 'Contribua para o jantar especial que teremos após o casamento. Um momento a dois.',
    price: 'R$ 150,00',
    img: './img/lanche.png',
    qrCode: './img/qr_150.png'
  },
  {
    name: 'Cobertor pra noiva estar sempre coberta de razão',
    desc: 'Para os dias frios e para a noiva ter sempre razão (ou pelo menos se sentir assim).',
    price: 'R$ 200,00',
    img: './img/cobertor.png',
    qrCode: './img/qr_200.png'
  },
  {
    name: '14 meses de aluguel',
    desc: 'Ajude a pagar o aluguel do nosso lar. Cada contribuição faz diferença!',
    price: 'R$ 250,00',
    img: './img/aluguel.png',
    qrCode: './img/qr_250.png'
  },
  {
    name: 'Ajude a pagar o cartão',
    desc: 'Qualquer quantia é bem-vinda para ajudar com os gastos do casamento.',
    price: 'Qualquer quantia',
    img: './img/gato.png',
    qrCode: './img/qr_qualquer.png'
  }
];

// ════════════════════════════════
// DADOS — RECADOS
// ════════════════════════════════
const rules = [
  {
    icon: '📵',
    title: 'Modo Cerimônia',
    desc: 'Durante a cerimônia, pedimos que celulares fiquem no silencioso ou desligados. Nosso fotógrafo registrará tudo — aproveite o momento com presença.'
  },
  {
    icon: '🌿',
    title: 'Nosso casamento será ao ar livre, em meio à natureza.',
    desc: 'Recomendamos levar repelente, principalmente para quem é mais sensível a picadas de insetos.'
  },
  {
    icon: '👗',
    title: 'Dress Code',
    desc: 'Trajes de esporte finos. Pedimos que não vistam branco, azul serenity, verde oliva e marsala.'
  },
  {
    icon: '',
    title: 'Preencher',
    desc: 'Preencher.'
  },
  {
    icon: '🚗',
    title: 'Estacionamento',
    desc: 'O local conta com valet gratuito. Indicamos também o transporte por aplicativo para quem quiser celebrar à vontade.'
  },
  {
    icon: '🎁',
    title: 'Presentes',
    desc: 'Se quiser nos presentear, nossa lista está disponível neste site.'
  },
  {
    icon: '⏰',
    title: 'Pontualidade',
    desc: 'A cerimônia inicia às 15h35. Pedimos que os convidados estejam acomodados com 15 minutos de antecedência.'
  },
  {
    icon: '🤳',
    title: 'Redes Sociais',
    desc: 'Após a festa, sinta-se à vontade para postar! Marque-nos com a hashtag #JoaoENathaly2026 e compartilhe os momentos mais bonitos.'
  },
  {
    icon: '',
    title: 'Preencher',
    desc: 'Preencher.'
  }
];

// ════════════════════════════════
// CONTAGEM REGRESSIVA
// ════════════════════════════════
const weddingDate = new Date('2026-08-15T16:00:00');

function updateCountdown() {
  const now  = new Date();
  const diff = weddingDate - now;

  if (diff <= 0) {
    ['cd-days', 'cd-hours', 'cd-mins', 'cd-secs'].forEach(id => {
      document.getElementById(id).textContent = '00';
    });
    return;
  }

  const days    = Math.floor(diff / 86400000);
  const hours   = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);

  document.getElementById('cd-days').textContent  = String(days).padStart(2, '0');
  document.getElementById('cd-hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('cd-mins').textContent  = String(minutes).padStart(2, '0');
  document.getElementById('cd-secs').textContent  = String(seconds).padStart(2, '0');
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ════════════════════════════════
// NAVEGAÇÃO — HAMBÚRGUER
// ════════════════════════════════
const navbar      = document.getElementById('navbar');
const hamburger   = document.getElementById('hamburger');
const navMenu     = document.getElementById('nav-menu');
const navOverlay  = document.getElementById('nav-overlay');
const navLinks    = document.querySelectorAll('.nav-link');
const sections    = document.querySelectorAll('section[id]');

function openMenu() {
  hamburger.classList.add('open');
  navMenu.classList.add('open');
  navOverlay.classList.add('open');
  hamburger.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

function closeMenu() {
  hamburger.classList.remove('open');
  navMenu.classList.remove('open');
  navOverlay.classList.remove('open');
  hamburger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', () => {
  hamburger.classList.contains('open') ? closeMenu() : openMenu();
});

navOverlay.addEventListener('click', closeMenu);

// Fecha o menu ao clicar em qualquer link (exceto presença, que tem modal)
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    if (link.id !== 'presenca-link') closeMenu();
  });
});

// Scroll: fundo da navbar + link ativo
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 80);

  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

// ════════════════════════════════
// RENDERIZAR PRESENTES
// ════════════════════════════════
function renderGifts() {
  const container = document.getElementById('gifts-container');

  gifts.forEach(gift => {
    const card = document.createElement('div');
    card.classList.add('gift-card');
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `Ver detalhes de ${gift.name}`);
    card.addEventListener('click', () => openModal(gift));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(gift);
      }
    });

    card.innerHTML = `
      <img class="gift-img" src="${gift.img}" alt="${gift.name}" loading="lazy">
      <div class="gift-info">
        <p class="gift-name">${gift.name}</p>
        <p class="gift-desc">${gift.desc}</p>
        <div class="gift-footer">
          <span class="gift-price">${gift.price}</span>
          <button class="gift-btn" aria-hidden="true">Presentear</button>
        </div>
      </div>
    `;

    container.appendChild(card);
  });
}

// ════════════════════════════════
// RENDERIZAR RECADOS
// ════════════════════════════════
function renderRules() {
  const container = document.getElementById('rules-container');

  rules.forEach((rule, index) => {
    const card = document.createElement('div');
    card.classList.add('rule-card');

    card.innerHTML = `
      <span class="rule-num">${String(index + 1).padStart(2, '0')}</span>
      <span class="rule-icon">${rule.icon}</span>
      <p class="rule-title">${rule.title}</p>
      <p class="rule-desc">${rule.desc}</p>
    `;

    container.appendChild(card);
  });
}

// ════════════════════════════════
// MODAL DE PRESENTE
// ════════════════════════════════
const modalOverlay = document.getElementById('modal');
const pixModalOverlay = document.getElementById('pix-modal');

const PIX_KEY = 'joaonathaly@email.com';

let currentGift = null;

function openModal(gift) {
  currentGift = gift;
  document.getElementById('modal-img').src          = gift.img;
  document.getElementById('modal-img').alt          = gift.name;
  document.getElementById('modal-name').textContent  = gift.name;
  document.getElementById('modal-desc').textContent  = gift.desc;
  document.getElementById('modal-price').textContent = gift.price;
  modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

function openPixModal(gift) {
  document.getElementById('pix-gift-name').textContent  = gift.name;
  document.getElementById('pix-gift-price').textContent = gift.price;

  const qrImg = document.getElementById('pix-qr-img');
  qrImg.src = gift.qrCode || './img/qr_code.svg';
  qrImg.alt = `QR Code para presentear ${gift.name}`;

  document.getElementById('pix-key-display').textContent = PIX_KEY;

  const copyBtn = document.getElementById('btn-copy-pix');
  copyBtn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg> Copiar chave PIX`;
  copyBtn.classList.remove('copied');

  pixModalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closePixModal() {
  pixModalOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('modal-present-btn').addEventListener('click', () => {
  closeModal();
  if (currentGift) openPixModal(currentGift);
});

modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});
document.getElementById('modal-close').addEventListener('click', closeModal);

pixModalOverlay.addEventListener('click', (e) => {
  if (e.target === pixModalOverlay) closePixModal();
});
document.getElementById('pix-modal-close').addEventListener('click', closePixModal);

document.getElementById('btn-copy-pix').addEventListener('click', () => {
  navigator.clipboard.writeText(PIX_KEY).then(() => {
    const btn = document.getElementById('btn-copy-pix');
    btn.innerHTML = `✓ Chave copiada!`;
    btn.classList.add('copied');
    setTimeout(() => {
      btn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg> Copiar chave PIX`;
      btn.classList.remove('copied');
    }, 3000);
  }).catch(() => {
    const el = document.createElement('textarea');
    el.value = PIX_KEY;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    const btn = document.getElementById('btn-copy-pix');
    btn.innerHTML = `✓ Chave copiada!`;
    btn.classList.add('copied');
    setTimeout(() => {
      btn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg> Copiar chave PIX`;
      btn.classList.remove('copied');
    }, 3000);
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
    closePixModal();
    closePresencaModal();
  }
});

// ════════════════════════════════
// MODAL DE CONFIRMAÇÃO DE PRESENÇA
// ════════════════════════════════
const presencaLink    = document.getElementById('presenca-link');
const presencaModal   = document.getElementById('presenca-modal');
const presencaClose   = document.getElementById('presenca-close');
const presencaFeedback = document.getElementById('presenca-feedback');

// Estado dos acompanhantes
let acompanhantes = [];

async function openPresencaModal(e) {
  e.preventDefault();
  // Reset completo do modal
  acompanhantes = [];
  renderAcompanhantes();
  document.getElementById('presenca-feedback').textContent = '';
  document.getElementById('presenca-feedback').className = 'presenca-feedback';
  document.getElementById('presenca-acoes').style.display = 'none';
  presencaModal.classList.add('open');
  document.body.style.overflow = 'hidden';
  // Recarrega do Supabase quem já confirmou e reconstrói o select
  nomesJaConfirmados = await buscarNomesConfirmados();
  popularSelectConvidados('presenca-nome-select');
}

function closePresencaModal() {
  presencaModal.classList.remove('open');
  document.body.style.overflow = '';
}

presencaLink.addEventListener('click', openPresencaModal);
presencaClose.addEventListener('click', closePresencaModal);
presencaModal.addEventListener('click', (e) => {
  if (e.target === presencaModal) closePresencaModal();
});

// Popula o select de convidados (filtrando já confirmados)
function popularSelectConvidados(selectId) {
  const select = document.getElementById(selectId);
  const disponiveis = CONVIDADOS.filter(n => !nomesJaConfirmados.has(n));
  select.innerHTML = '<option value="">— Selecione um nome —</option>';
  disponiveis.forEach(nome => {
    const opt = document.createElement('option');
    opt.value = nome;
    opt.textContent = nome;
    select.appendChild(opt);
  });
}

// Mostra os botões de ação ao selecionar o nome principal
document.getElementById('presenca-nome-select').addEventListener('change', function () {
  const acoes = document.getElementById('presenca-acoes');
  acoes.style.display = this.value ? 'flex' : 'none';
  document.getElementById('presenca-feedback').textContent = '';
});

// Adicionar acompanhante
document.getElementById('btn-add-acompanhante').addEventListener('click', () => {
  const id = Date.now();
  acompanhantes.push({ id, nome: '' });
  renderAcompanhantes();
});

function renderAcompanhantes() {
  const container = document.getElementById('acompanhantes-lista');
  container.innerHTML = '';

  acompanhantes.forEach((ac, index) => {
    const item = document.createElement('div');
    item.classList.add('acompanhante-item');
    item.dataset.id = ac.id;

    item.innerHTML = `
      <span class="acomp-num">${index + 1}.</span>
      <select class="acomp-select" aria-label="Nome do acompanhante ${index + 1}">
        <option value="">— Selecione o nome —</option>
        ${CONVIDADOS.map(n => `<option value="${n}" ${n === ac.nome ? 'selected' : ''}>${n}</option>`).join('')}
      </select>
      <button class="btn-remover-acomp" aria-label="Remover acompanhante ${index + 1}" data-id="${ac.id}">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
        </svg>
      </button>
    `;

    // Evento de mudança no select do acompanhante
    item.querySelector('.acomp-select').addEventListener('change', function () {
      const found = acompanhantes.find(a => a.id === ac.id);
      if (found) found.nome = this.value;
    });

    // Evento de remover
    item.querySelector('.btn-remover-acomp').addEventListener('click', () => {
      acompanhantes = acompanhantes.filter(a => a.id !== ac.id);
      renderAcompanhantes();
    });

    container.appendChild(item);
  });
}

// Confirmar presença (IRÁ)
document.getElementById('btn-confirmar').addEventListener('click', async () => {
  await enviarPresenca(true);
});

// Não confirmar presença (NÃO IRÁ)
document.getElementById('btn-nao-confirmar').addEventListener('click', async () => {
  await enviarPresenca(false);
});

// Nomes já confirmados — carregado do Supabase
let nomesJaConfirmados = new Set();

// Atualiza todos os selects removendo nomes já confirmados
function atualizarSelectsDisponiveis() {
  const disponiveis = CONVIDADOS.filter(n => !nomesJaConfirmados.has(n));

  const sel = document.getElementById('presenca-nome-select');
  const valorAtual = sel.value;
  sel.innerHTML = '<option value="">— Selecione seu nome —</option>';
  disponiveis.forEach(n => {
    const opt = document.createElement('option');
    opt.value = n;
    opt.textContent = n;
    if (n === valorAtual) opt.selected = true;
    sel.appendChild(opt);
  });

  document.querySelectorAll('.acomp-select').forEach(asel => {
    const val = asel.value;
    asel.innerHTML = '<option value="">— Selecione o nome —</option>';
    disponiveis.forEach(n => {
      const opt = document.createElement('option');
      opt.value = n;
      opt.textContent = n;
      if (n === val) opt.selected = true;
      asel.appendChild(opt);
    });
  });
}

async function enviarPresenca(confirmado) {
  const nomeSelect = document.getElementById('presenca-nome-select');
  const nome = nomeSelect.value.trim();
  const feedback = document.getElementById('presenca-feedback');

  if (!nome) {
    feedback.textContent = 'Por favor, selecione seu nome.';
    feedback.className = 'presenca-feedback erro';
    return;
  }

  const acompInvalido = acompanhantes.some(a => !a.nome);
  if (acompInvalido) {
    feedback.textContent = 'Por favor, selecione o nome de todos os acompanhantes adicionados.';
    feedback.className = 'presenca-feedback erro';
    return;
  }

  document.getElementById('btn-confirmar').disabled = true;
  document.getElementById('btn-nao-confirmar').disabled = true;
  feedback.textContent = 'Enviando...';
  feedback.className = 'presenca-feedback';

  const payload = {
    nome,
    confirmado,
    acompanhantes: acompanhantes.map(a => a.nome)
  };

  try {
    await salvarPresenca(payload);

    // Remove nome confirmado (e acompanhantes) da lista em memória
    nomesJaConfirmados.add(nome);
    acompanhantes.forEach(a => { if (a.nome) nomesJaConfirmados.add(a.nome); });
    atualizarSelectsDisponiveis();

    if (confirmado) {
      feedback.textContent = `✅ Que alegria, ${nome.split(' ')[0]}! Sua presença foi confirmada. Mal podemos esperar para celebrar com você! 💛`;
    } else {
      feedback.textContent = `💙 Tudo bem, ${nome.split(' ')[0]}. Sentiremos sua falta! Obrigado por avisar.`;
    }
    feedback.className = 'presenca-feedback sucesso';

    setTimeout(() => {
      closePresencaModal();
      feedback.textContent = '';
      feedback.className = 'presenca-feedback';
    }, 4000);
  } catch (err) {
    console.error(err);
    feedback.textContent = `Erro: ${err.message}`;
    feedback.className = 'presenca-feedback erro';
    document.getElementById('btn-confirmar').disabled = false;
    document.getElementById('btn-nao-confirmar').disabled = false;
  }
}

// ════════════════════════════════
// BOTÃO VOLTAR AO TOPO
// ════════════════════════════════
const backToTop = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
  if (window.scrollY > 600) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ════════════════════════════════
// INICIALIZAÇÃO
// ════════════════════════════════
document.addEventListener('DOMContentLoaded', async () => {
  renderGifts();
  renderRules();
  // Carrega do Supabase quem já confirmou antes de montar o select
  nomesJaConfirmados = await buscarNomesConfirmados();
  popularSelectConvidados('presenca-nome-select');
});