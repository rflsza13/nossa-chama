# Nossa chama 🔥

Site one page (mensagem de fim de ano) com uma chama animada que muda conforme a página rola.
HTML + CSS + JavaScript puro, sem dependências nem etapa de build.

## Estrutura
```
index.html          textos das telas (cada <section> é uma tela)
css/style.css       visual
js/main.js          chama, chuva, cores, contadores
js/music.js         música de fundo e botão ♪
assets/audio/       coloque aqui seus mp3 (playlist)
```

## Música (playlist)
Salve os mp3 em `assets/audio/` e ajuste a lista `PLAYLIST` no topo de `js/music.js` (nome do arquivo e título de cada música).
Elas tocam em sequência e voltam para a primeira ao terminar. O título aparece ao lado do botão ♪ por alguns segundos quando ele é apertado.
Arquivo que não existir é pulado; se nenhum existir, toca uma melodia ambiente gerada pelo navegador. Prefira arquivos leves (1 a 4 MB cada).

## Rodar no computador
```
python3 -m http.server 8000
```
e abrir http://localhost:8000

## Publicar no GitHub Pages
1. Crie um repositório e envie estes arquivos (o `index.html` na raiz).
2. Em **Settings → Pages**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`.
3. Em alguns minutos o site fica em `https://SEU-USUARIO.github.io/NOME-DO-REPO/`.

## Personalizar
- **Textos:** em `index.html`. Se adicionar ou remover uma tela, ajuste também as listas `S` e `C` em `js/main.js` (uma linha por tela, na mesma ordem) e o valor de `N` (número de telas menos 1).
- **Datas:** `START` (início) e `NEWYEAR` (virada) no topo de `js/main.js`.
- **Chama por tela** (`S`): `[tamanho, vento, chuva, brasas]`.
- **Cores por tela** (`C`): `[fundo, texto]`.

## Fogos da virada
`js/fireworks.js` mostra fogos nas duas últimas telas depois da meia-noite de 1º de janeiro de 2027 (e em toda visita seguinte).
Para pré-visualizar antes da data, abra o site com `?fogos` no final do endereço.

## Prévia do link (WhatsApp)
No `index.html`, as meta tags `og:` definem o cartão do link. Troque `SEU-USUARIO` e `NOME-DO-REPO` pelo endereço real do GitHub Pages
(o `og:image` precisa ser um endereço completo). A imagem fica em `assets/preview.jpg`. O WhatsApp guarda a prévia em cache, então testar com o link já publicado.

## Carta de abertura
O site começa com um envelope (em `index.html`, `<div id="carta">`, animado por `js/intro.js`). Ao tocar, a carta abre e entra na primeira tela. O toque também liga a música.
