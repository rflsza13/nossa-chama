# Nossa chama 🔥

Site one page (mensagem de fim de ano) com uma chama animada que muda conforme a página rola.
HTML + CSS + JavaScript puro, sem dependências nem etapa de build.

## Estrutura
```
index.html          textos das telas (cada <section> é uma tela)
css/style.css       visual
js/main.js          chama, chuva, cores, contadores
js/music.js         música de fundo e botão ♪
assets/audio/       coloque aqui musica.mp3
```

## Música
Salve o arquivo como `assets/audio/musica.mp3`. Para outro nome, mude o `src` do `<audio id="bgm">` no `index.html`.
Sem o arquivo, toca uma melodia ambiente gerada pelo navegador. Prefira arquivos leves (1 a 4 MB).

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
