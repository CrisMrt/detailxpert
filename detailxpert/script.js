// Comum a todas as páginas. Cada bloco só corre se os elementos existirem.
(() => {
  // Comparações antes/depois
  document.querySelectorAll('.ba').forEach(el => {
    const r = el.querySelector('input'), t = el.querySelector('.top');
    if (!r || !t) return;
    const set = () => {
      t.style.clipPath = `inset(0 ${100 - r.value}% 0 0)`;
      el.style.setProperty('--p', r.value + '%');
    };
    r.insertAdjacentHTML('beforebegin', '<span class="pega" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/></svg></span>');
    r.addEventListener('input', set);
    set();
  });

  // Menu mobile
  const nav = document.querySelector('.nav'), menu = document.querySelector('.menu');
  if (nav && menu) {
    const abrir = sim => {
      nav.classList.toggle('aberto', sim);
      menu.setAttribute('aria-expanded', sim);
      menu.setAttribute('aria-label', sim ? 'Fechar menu' : 'Abrir menu');
    };
    const aberto = () => nav.classList.contains('aberto');
    menu.addEventListener('click', () => abrir(!aberto()));
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && aberto()) { abrir(false); menu.focus(); }
    });
    document.addEventListener('click', e => { if (aberto() && !nav.contains(e.target)) abrir(false); });
    nav.addEventListener('focusout', e => { if (e.relatedTarget && !nav.contains(e.relatedTarget)) abrir(false); });
  }

  // Ligações de WhatsApp: o número vem sempre de config.js
  const whatsapp = texto => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
  document.querySelectorAll('[data-wa]').forEach(a => {
    a.href = whatsapp(a.dataset.wa);
    a.target = '_blank';
    a.rel = 'noopener';
  });

  // Carrinho: { idDoProduto: quantidade } em localStorage
  const CHAVE = 'detailxpert-carrinho';
  const MAX = 99;
  const ler = () => {
    const limpo = {};
    try {
      const dados = JSON.parse(localStorage.getItem(CHAVE)) || {};
      for (const [id, q] of Object.entries(dados)) if (Number.isInteger(q) && q > 0) limpo[id] = Math.min(q, MAX);
    } catch { /* sem localStorage ou dados inválidos: carrinho vazio */ }
    return limpo;
  };
  const contar = carrinho => {
    const n = Object.values(carrinho).reduce((a, b) => a + b, 0);
    document.querySelectorAll('.carrinho').forEach(a => {
      const c = a.querySelector('.conta');
      c.textContent = n;
      c.hidden = !n;
      a.setAttribute('aria-label', `Carrinho: ${n} ${n === 1 ? 'artigo' : 'artigos'}`);
    });
  };
  const gravar = carrinho => {
    try { localStorage.setItem(CHAVE, JSON.stringify(carrinho)); } catch { /* fica só em memória */ }
    contar(carrinho);
  };
  contar(ler());

  // Usado por loja.js
  window.DX = { whatsapp, ler, gravar, contar, CHAVE, MAX };
})();
