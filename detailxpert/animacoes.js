// Animações do site. São só decoração: sem este ficheiro tudo continua a funcionar.
// Com "reduzir movimento" ligado no sistema, nada aqui corre.
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const rato = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const CURVA = 'cubic-bezier(.2,.7,.2,1)';

  // Uma transição entre páginas interrompida (clique rápido, recarregar) não é um erro
  ['pageswap', 'pagereveal'].forEach(t => window.addEventListener(t, e => {
    const v = e.viewTransition;
    if (v) [v.ready, v.finished, v.updateCallbackDone].forEach(q => q?.catch(() => {}));
  }));

  // ---------- Elementos que entram ao fazer scroll ----------
  const entrar = (el, atraso = 0) => {
    el.classList.remove('espera');
    el.animate([{ opacity: 0, translate: '0 32px' }, { opacity: 1, translate: '0 0' }],
      { duration: 700, delay: atraso, easing: CURVA, fill: 'backwards' });
  };
  const aoVer = new IntersectionObserver(vistos => {
    vistos.filter(v => v.isIntersecting).forEach((v, i) => {
      aoVer.unobserve(v.target);
      entrar(v.target, i * 90);
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('main .wrap > *, main.wrap > *, .cards:not(.produtos) > *, .ba-grid > *, .gallery > *, .servicos > *, .cols > *').forEach(el => {
    // Os contentores não entram: entram os filhos, um a um
    if (el.matches('.cards, .ba-grid, .gallery, .servicos, .contactos, dialog, noscript')) return;
    el.classList.add('espera');
    aoVer.observe(el);
  });

  // ---------- Antes/depois: demonstração automática, uma vez ----------
  const demo = new IntersectionObserver(vistos => vistos.forEach(v => {
    if (!v.isIntersecting) return;
    demo.unobserve(v.target);
    const r = v.target.querySelector('input');
    let parar = false, inicio;
    ['pointerdown', 'keydown', 'input'].forEach(t => r.addEventListener(t, e => { if (e.isTrusted) parar = true; }));
    const DUR = 2600;
    const passo = t => {
      if (parar) return;
      inicio ??= t;
      const k = Math.min(1, (t - inicio) / DUR);
      r.value = 50 + 38 * Math.sin(k * Math.PI * 2) * (1 - k * .35);
      r.dispatchEvent(new Event('input'));
      if (k < 1) requestAnimationFrame(passo);
    };
    setTimeout(() => requestAnimationFrame(passo), 500);
  }), { threshold: .6 });
  document.querySelectorAll('.ba').forEach(el => demo.observe(el));

  // ---------- Luz nos hexágonos do fundo (o teto do estúdio) ----------
  const luz = document.createElement('div');
  luz.className = 'luz';
  luz.setAttribute('aria-hidden', 'true');
  document.body.prepend(luz);
  if (rato) {
    let x, y, pedido;
    document.addEventListener('pointermove', e => {
      x = e.clientX; y = e.clientY;
      const cartao = e.target.closest?.('.cards article, .chamada');
      if (cartao) {
        const c = cartao.getBoundingClientRect();
        cartao.style.setProperty('--mx', `${x - c.left}px`);
        cartao.style.setProperty('--my', `${y - c.top}px`);
      }
      pedido ||= requestAnimationFrame(() => {
        pedido = 0;
        luz.style.setProperty('--lx', `${x}px`);
        luz.style.setProperty('--ly', `${y}px`);
      });
    }, { passive: true });
  }

  // ---------- Loja ----------
  const grelha = document.getElementById('produtos');
  if (grelha) {
    // Ao abrir, filtrar ou pesquisar, os cartões voltam a entrar
    const animar = () => [...grelha.children].forEach((el, i) => entrar(el, Math.min(i, 8) * 60));
    new MutationObserver(animar).observe(grelha, { childList: true });
  }
  // A foto do produto voa para o carrinho
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-add]'), destino = document.querySelector('.nav .carrinho');
    if (!b || !destino) return;
    const foto = b.closest('article')?.querySelector('img');
    const salto = atraso => destino.animate([{ scale: 1 }, { scale: 1.25 }, { scale: 1 }], { duration: 350, delay: atraso, easing: 'ease-out' });
    if (!foto) { salto(0); return; }
    const a = foto.getBoundingClientRect(), d = destino.getBoundingClientRect();
    const voo = foto.cloneNode();
    voo.className = 'voo';
    voo.alt = '';
    voo.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;
    document.body.append(voo);
    const dx = d.left + d.width / 2 - a.left - a.width / 2, dy = d.top + d.height / 2 - a.top - a.height / 2;
    voo.animate([{ opacity: .9 }, { opacity: .9, offset: .7 }, { translate: `${dx}px ${dy}px`, scale: .08, opacity: 0 }],
      { duration: 650, easing: 'cubic-bezier(.5,0,.3,1)' }).finished.finally(() => voo.remove());
    salto(520);
  });
})();
