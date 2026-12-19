// Loja: catálogo, detalhe do produto, carrinho e encomenda por WhatsApp.
// Os produtos vêm de produtos.js e o número de WhatsApp de config.js.
(() => {
  const $ = id => document.getElementById(id);
  const grelha = $('produtos');
  if (!grelha || typeof PRODUTOS === 'undefined' || !window.DX) return;
  const { whatsapp, ler, gravar, contar, CHAVE, MAX } = window.DX;

  const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const euros = n => new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' }).format(n);
  const temPreco = p => typeof p.preco === 'number';
  const preco = p => temPreco(p) ? euros(p.preco) : 'Sob consulta';
  const fotos = p => p.imagens && p.imagens.length ? p.imagens : ['assets/placeholder.svg'];
  const produto = id => PRODUTOS.find(p => p.id === id);
  // Com uma janela aberta, só a região de estado dentro dela é lida por leitores de ecrã
  const avisar = t => { (document.querySelector('dialog[open]') || document).querySelector('.aviso').textContent = t; };

  // ---------- Mensagem de WhatsApp ----------
  const mensagem = (linhas, dados = {}) => {
    const v = n => (dados[n] || '').trim();
    const total = linhas.every(([p]) => temPreco(p)) ? linhas.reduce((s, [p, q]) => s + p.preco * q, 0) : null;
    return [
      'Olá, DetailXpert! Gostaria de encomendar:',
      '',
      ...linhas.map(([p, q]) => `• ${q} × ${p.nome} — ${temPreco(p) ? euros(p.preco * q) : 'Sob consulta'}`),
      ...(total === null ? [] : ['', `Total: ${euros(total)}`]),
      '',
      'Dados do carro',
      `Marca: ${v('marca')}`,
      `Modelo: ${v('modelo')}`,
      `Ano: ${v('ano')}`,
      '',
      `Nome: ${v('nome')}`,
      `Localidade: ${v('localidade')}`
    ].join('\n');
  };

  const botoes = p => p.disponivel
    ? `<button class="btn small" type="button" data-add="${esc(p.id)}">Adicionar ao carrinho</button>
       <a class="btn small alt" href="${esc(whatsapp(mensagem([[p, 1]])))}" target="_blank" rel="noopener" aria-label="Encomendar ${esc(p.nome)} por WhatsApp">Encomendar por WhatsApp</a>`
    : '<button class="btn small" type="button" disabled>Indisponível</button>';
  const etiquetas = p => `<div class="etiquetas">${p.exemplo ? '<span class="etiqueta">Exemplo</span>' : ''}${p.disponivel ? '' : '<span class="etiqueta">Indisponível</span>'}</div>`;

  // ---------- Catálogo e filtros ----------
  let categoria = '';
  const norm = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

  const mostrar = () => {
    const q = norm($('pesquisa').value.trim());
    const lista = PRODUTOS.filter(p => (!categoria || p.categoria === categoria) && norm(p.nome).includes(q));
    grelha.innerHTML = lista.map(p => `
      <article>
        ${etiquetas(p)}
        <img src="${esc(fotos(p)[0])}" alt="" width="800" height="600" loading="lazy">
        <p class="cat">${esc(p.categoria)}</p>
        <h3><button type="button" data-ver="${esc(p.id)}" aria-haspopup="dialog">${esc(p.nome)}</button></h3>
        <p>${esc(p.descricao)}</p>
        <p class="preco">${preco(p)}</p>
        <div class="compra">${botoes(p)}</div>
      </article>`).join('');
    $('resultado').textContent = lista.length ? '' : 'Não encontrámos produtos com esse nome ou categoria.';
  };

  const filtros = $('categorias');
  filtros.innerHTML = ['', ...new Set(PRODUTOS.map(p => p.categoria))].map(c =>
    `<button class="btn small alt" type="button" data-cat="${esc(c)}" aria-pressed="${c === categoria}">${esc(c || 'Todos')}</button>`).join('');
  filtros.addEventListener('click', e => {
    const b = e.target.closest('[data-cat]');
    if (!b) return;
    categoria = b.dataset.cat;
    filtros.querySelectorAll('[data-cat]').forEach(x => x.setAttribute('aria-pressed', x === b));
    mostrar();
  });
  $('pesquisa').addEventListener('input', mostrar);

  // ---------- Janelas (Esc é nativo do <dialog>) ----------
  const detalhe = $('detalhe'), janela = $('carrinho');
  [detalhe, janela].forEach(d => {
    let fora = false; // só fecha se o clique começar e acabar fora da janela
    const eFora = e => {
      const r = d.getBoundingClientRect();
      return e.target === d && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom);
    };
    d.addEventListener('pointerdown', e => { fora = eFora(e); });
    d.addEventListener('click', e => {
      if ((fora && eFora(e)) || e.target.closest('.fechar')) d.close();
    });
    d.addEventListener('keydown', e => {
      if (e.key !== 'Tab') return;
      const focaveis = [...d.querySelectorAll('a[href],button:not(:disabled),input')].filter(x => x.offsetParent);
      const primeiro = focaveis[0], ultimo = focaveis[focaveis.length - 1];
      if (e.shiftKey && document.activeElement === primeiro) { e.preventDefault(); ultimo.focus(); }
      else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primeiro.focus(); }
    });
  });

  const ver = p => {
    const imgs = fotos(p);
    $('detalhe-corpo').innerHTML = `
      <div class="fotos">
        ${etiquetas(p)}
        <img src="${esc(imgs[0])}" alt="${esc(p.nome)}" width="800" height="800">
        ${imgs.length > 1 ? `<div class="minis">${imgs.map((f, i) =>
          `<button type="button" data-foto="${esc(f)}" aria-pressed="${!i}" aria-label="Ver foto ${i + 1} de ${imgs.length}"><img src="${esc(f)}" alt="" width="64" height="64"></button>`).join('')}</div>` : ''}
      </div>
      <div class="info">
        <p class="tag">${esc(p.categoria)}</p>
        <h2 id="detalhe-titulo">${esc(p.nome)}</h2>
        <p class="desc">${esc(p.descricao)}</p>
        <p class="preco">${preco(p)}</p>
        <div class="compra acoes">${botoes(p)}</div>
      </div>`;
    detalhe.showModal();
    detalhe.scrollTop = 0;
  };
  detalhe.addEventListener('click', e => {
    const b = e.target.closest('[data-foto]');
    if (!b) return;
    detalhe.querySelector('.fotos>img').src = b.dataset.foto;
    detalhe.querySelectorAll('[data-foto]').forEach(x => x.setAttribute('aria-pressed', x === b));
  });

  // ---------- Carrinho ----------
  let carrinho = ler();
  const linhas = () => Object.entries(carrinho).map(([id, q]) => [produto(id), q]).filter(([p]) => p && p.disponivel);
  // Retira artigos que entretanto saíram do catálogo ou ficaram indisponíveis
  const limpar = () => { carrinho = Object.fromEntries(linhas().map(([p, q]) => [p.id, q])); };

  const dados = $('dados');
  const atualizarLink = () => {
    $('finalizar').href = whatsapp(mensagem(linhas(), Object.fromEntries(new FormData(dados))));
  };
  dados.addEventListener('input', atualizarLink);
  dados.addEventListener('submit', e => { e.preventDefault(); $('finalizar').click(); });

  const desenhar = () => {
    const ls = linhas();
    $('linhas').innerHTML = ls.map(([p, q]) => `
      <li>
        <img src="${esc(fotos(p)[0])}" alt="" width="64" height="64">
        <div>${esc(p.nome)}<small>${preco(p)}</small></div>
        <div class="qtd" role="group" aria-label="Quantidade de ${esc(p.nome)}">
          <button class="icone" type="button" data-id="${esc(p.id)}" data-op="menos" aria-label="Diminuir quantidade"${q <= 1 ? ' disabled' : ''}>−</button>
          <output>${q}</output>
          <button class="icone" type="button" data-id="${esc(p.id)}" data-op="mais" aria-label="Aumentar quantidade"${q >= MAX ? ' disabled' : ''}>+</button>
        </div>
        <button class="remover" type="button" data-id="${esc(p.id)}" data-op="remover" aria-label="Remover ${esc(p.nome)}">Remover</button>
      </li>`).join('');
    $('vazio').hidden = ls.length > 0;
    $('cheio').hidden = !ls.length;
    const todos = ls.every(([p]) => temPreco(p));
    $('total').innerHTML = todos
      ? `<span>Total</span><strong>${euros(ls.reduce((s, [p, q]) => s + p.preco * q, 0))}</strong>`
      : '<span class="nota">Há artigos sob consulta: o total é confirmado por WhatsApp.</span>';
    atualizarLink();
  };
  const guardar = () => { gravar(carrinho); desenhar(); };

  $('linhas').addEventListener('click', e => {
    const b = e.target.closest('[data-op]');
    if (!b) return;
    const { id, op } = b.dataset;
    if (op === 'remover') delete carrinho[id];
    else carrinho[id] = Math.max(1, Math.min(MAX, carrinho[id] + (op === 'mais' ? 1 : -1)));
    guardar();
    // A lista foi redesenhada: devolve o foco ao sítio certo
    const botoesDaLinha = [...$('linhas').querySelectorAll('button:not(:disabled)')].filter(x => x.dataset.id === id);
    (botoesDaLinha.find(x => x.dataset.op === op) || botoesDaLinha[0] || janela.querySelector('.fechar')).focus();
    avisar(op === 'remover' ? 'Artigo removido do carrinho.' : `Quantidade: ${carrinho[id]}.`);
  });

  document.addEventListener('click', e => {
    const add = e.target.closest('[data-add]'), abrirProduto = e.target.closest('[data-ver]'), abrirCarrinho = e.target.closest('a.carrinho');
    if (add) {
      const p = produto(add.dataset.add);
      carrinho[p.id] = Math.min(MAX, (carrinho[p.id] || 0) + 1);
      guardar();
      avisar(`${p.nome} adicionado ao carrinho.`);
      add.textContent = 'Adicionado ✓';
      clearTimeout(add._t);
      add._t = setTimeout(() => { add.textContent = 'Adicionar ao carrinho'; }, 1500);
    } else if (abrirProduto) ver(produto(abrirProduto.dataset.ver));
    else if (abrirCarrinho && !e.ctrlKey && !e.metaKey && !e.shiftKey) { e.preventDefault(); desenhar(); janela.showModal(); }
  });

  // Carrinho alterado noutro separador
  window.addEventListener('storage', e => { if (e.key === CHAVE || e.key === null) { carrinho = ler(); limpar(); contar(carrinho); desenhar(); } });

  mostrar();
  limpar();
  guardar();
  // Vindo do ícone do carrinho de outra página
  if (new URLSearchParams(location.search).has('carrinho')) {
    history.replaceState(null, '', location.pathname);
    janela.showModal();
  }
})();
