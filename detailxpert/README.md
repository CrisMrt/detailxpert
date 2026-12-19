# DetailXpert
Site estático (HTML/CSS/JS), sem build. A raiz do site é esta pasta (`detailxpert/`).
Deploy: repositório GitHub ligado ao Vercel. Cada `git push` para o `main` publica em produção; os outros branches geram um preview.

## Páginas
| Ficheiro | Conteúdo |
| --- | --- |
| `index.html` | Início: hero, resumo dos serviços, comparações em destaque, chamada para a loja |
| `servicos.html` | Os 4 serviços |
| `resultados.html` | Todas as comparações antes/depois e o estúdio |
| `loja.html` | Catálogo, detalhe do produto, carrinho e encomenda por WhatsApp |
| `contacto.html` | Formulário (abre o email) e contactos |
| `404.html` | Página não encontrada. Usa caminhos começados por `/`, porque aparece em qualquer endereço |

O header e o rodapé estão repetidos em cada página: uma alteração tem de ser feita nas seis. O link da página atual leva `aria-current="page"`.

## Scripts e estilos
- `style.css`: estilos de todas as páginas. As cores são as variáveis no topo.
- `config.js`: número de WhatsApp.
- `script.js`: comum a todas as páginas (slider, menu mobile, contador do carrinho, links de WhatsApp).
- `animacoes.js`: entradas ao fazer scroll, demonstração do antes/depois, luz dos hexágonos e voo para o carrinho. É só decoração e respeita a opção "reduzir movimento".
- `produtos.js`: lista de produtos da loja.
- `loja.js`: funcionamento da loja. Só é carregado em `loja.html`.
- `form.js`: formulário. Só é carregado em `contacto.html`.

## Acrescentar ou alterar produtos
Edita só o `produtos.js`. Copia um bloco e muda os valores:

```js
{
  id: 'champo-neutro',              // único, sem espaços nem acentos
  nome: 'Champô neutro',
  categoria: 'Kits de limpeza',     // uma categoria nova cria um filtro novo
  descricao: 'Texto curto.',
  preco: null,                      // número (ex.: 24.90) ou null para "Sob consulta"
  imagens: ['assets/champo.jpg'],   // a primeira é a principal; [] mostra uma imagem neutra
  disponivel: true                  // false mostra "Indisponível"
},
```

Os produtos atuais são exemplos (`exemplo: true` mostra a etiqueta "Exemplo"). Nos produtos reais, não ponhas essa linha.
O total do carrinho só aparece quando todos os artigos têm preço.

## Mudar o número de WhatsApp
Está na constante `WHATSAPP`, em `config.js` (formato `351` + número, só algarismos). Muda em todo o site: loja e botão flutuante.
Os telefones do rodapé, do contacto e dos dados JSON-LD (`index.html` e `contacto.html`) são independentes e mudam-se no HTML.

## Antes de publicar
Procura por `CONFIRMAR` nos ficheiros: marca o que falta validar com a empresa.
Se o domínio mudar, atualiza os endereços `detailxpert-detailxpert.vercel.app` no `<head>` de cada página (canónico, Open Graph e JSON-LD).

## Ver localmente
`python -m http.server` nesta pasta e abre `http://localhost:8000`.
