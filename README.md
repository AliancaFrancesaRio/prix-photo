# Prix Photo: artistas premiados

Página da Aliança Francesa Rio de Janeiro com os vencedores do Prix Photo (2024, 2025 e 2026).

## Colocar as fotos

1. Abra `imagens/<ano>/<artista>/`.
2. Copie as fotos para a pasta (`.jpg`, `.jpeg`, `.png` ou `.webp`).
3. Nomeie como `01.jpg`, `02.jpg`... para definir a ordem.

Qualquer quantidade de fotos funciona, e nenhuma é cortada. Em 2026, enquanto a pasta
estiver vazia, aparece a imagem usada na landing dos vencedores no RD Station.

## Publicar no GitHub Pages

1. Crie um repositório e envie todos os arquivos, inclusive a pasta oculta `.github`
   (o GitHub Desktop envia tudo; no Mac, o Finder não mostra pastas ocultas).
2. No repositório: **Settings > Pages > Build and deployment > Source: GitHub Actions**.
3. A cada alteração enviada à branch `main`, a página é publicada sozinha: a lista de fotos
   é atualizada e as imagens muito grandes são reduzidas na versão publicada.

No plano gratuito, o GitHub Pages exige repositório **público**: as fotos ficam acessíveis
a qualquer pessoa. Confirme a autorização de uso com os artistas.

## Ver no computador

    python3 scripts/gerar_fotos.py

Depois abra o `index.html` no navegador. Rode o comando de novo sempre que mudar as fotos.

## Editar

| O que mudar | Onde |
|---|---|
| Nomes, séries, textos, cor de cada ano | `dados/edicoes.js` |
| Cores gerais e fontes | início de `css/estilo.css` |
| Logo e imagem de rodapé | campos `logo` e `rodape` em `dados/edicoes.js` |

A logo e o rodapé ainda vêm do servidor do RD Station. Para guardá-los no repositório,
salve os arquivos em `imagens/geral/` e troque o endereço (ex.: `imagens/geral/logo.png`).

## Nova edição

Copie um bloco de ano em `dados/edicoes.js`, ajuste os dados e crie as pastas
correspondentes em `imagens/`.

## Conferir antes de divulgar

- 2026, 1º lugar: "Menegatti" (documento) ou "Menegetti" (landing de 2026).
- 2025, 1º lugar: "Silvana Pinto" (título no documento) ou "Silvana Mendes" (nome da pasta).
- 2025, 1º lugar: o texto estava cortado; a última frase incompleta ficou de fora.
- 2024: Ana Mendes não enviou material; Juliana Jacyntho e Moema Novais estão sem título de série.
