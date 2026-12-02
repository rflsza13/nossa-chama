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
