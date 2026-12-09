# Prix Photo: artistas premiados

Página da Aliança Francesa Rio de Janeiro com os vencedores do Prix Photo (2024, 2025 e 2026).

## Colocar as fotos

Qualquer quantidade de fotos funciona, e nenhuma é cortada. A página mostra as fotos de cada pasta
em `imagens/<ano>/<artista>/`, na ordem dos nomes (`01.jpg`, `02.jpg`...). Em 2026, enquanto a pasta
estiver vazia, aparece a imagem usada na landing dos vencedores no RD Station.

### Jeito recomendado (Mac): script que converte e reduz

As fotos originais costumam ser enormes (10 a 50 MB, às vezes TIFF). O script `scripts/preparar_fotos.sh`
converte tudo para `.jpg`, reduz para 2200 px no lado maior e coloca cada artista na pasta certa.

1. No Drive, baixe as pastas dos artistas e descompacte todas dentro de uma mesma pasta
   (ex.: `Downloads/fotos-prix-photo`). Os nomes das pastas não precisam ser mudados.
2. Abra o Terminal (`Cmd + Espaço`, digite `Terminal`, Enter).
3. Digite `cd`, um espaço, arraste a pasta do projeto (`prix-photo`) para a janela do Terminal e aperte Enter.
4. Digite `bash scripts/preparar_fotos.sh`, um espaço, arraste a pasta com as fotos baixadas e aperte Enter.
5. Espere aparecer "Pronto: X fotos preparadas". Linhas com `PULADA` ou `FALHOU` precisam de atenção.

O que o script faz e não faz:

- Reconhece cada artista pelo **nome da pasta no Drive**. Se a pasta tiver outro nome, aparece
  `PULADA (não reconheci o nome)`.
- Pula pastas de `imagens/` que **já têm fotos**, para não misturar nem duplicar. Para refazer um artista,
  apague as fotos da pasta dele e rode de novo.
- Copia **tudo** o que for imagem, inclusive o que não é da série (croquis, retratos do artista, imagens de
  layout, fotos de residência, cópias duplicadas). **Confira cada pasta e apague o que não for da série**
  antes de enviar. Os espaços na numeração não atrapalham.
- Usa o `sips`, que só existe no Mac.

### Jeito manual

1. Abra `imagens/<ano>/<artista>/`.
2. Copie as fotos para a pasta (`.jpg`, `.jpeg`, `.png` ou `.webp`, de preferência com até 2200 px).
3. Nomeie como `01.jpg`, `02.jpg`... para definir a ordem.

Formatos `.tif`, `.heic` e `.psd` não aparecem na página: converta para `.jpg` antes.

## Publicar no GitHub Pages

1. Crie um repositório e envie todos os arquivos, inclusive a pasta oculta `.github`
   (o GitHub Desktop envia tudo; no Mac, o Finder não mostra pastas ocultas).
2. No repositório: **Settings > Pages > Build and deployment > Source: GitHub Actions**.
3. A cada alteração enviada à branch `main`, a página é publicada sozinha: a lista de fotos
   é atualizada e as imagens muito grandes são reduzidas na versão publicada.

Para publicar mudanças (fotos novas, textos): no GitHub Desktop, escreva uma mensagem, clique em
**Commit to main** e depois em **Push origin**. Em 1 ou 2 minutos a página é atualizada. Se algo
der errado, a aba **Actions** do repositório no GitHub mostra o erro.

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

1. Copie um bloco de ano em `dados/edicoes.js` e ajuste os dados.
2. Crie as pastas correspondentes em `imagens/<ano>/<artista>/` (o campo `pasta` de cada artista
   em `dados/edicoes.js` tem de ser igual ao caminho).
3. Se for usar o script de fotos, abra `scripts/preparar_fotos.sh` e inclua, na lista `destino_de`,
   uma linha por artista novo, no formato `*parte do nome da pasta no Drive*) echo "<ano>/<pasta>" ;;`.
   Sem isso, o script mostra `PULADA` para as pastas novas.

## Conferir antes de divulgar

- 2026, 1º lugar: "Menegatti" (documento) ou "Menegetti" (landing de 2026).
- 2025, 1º lugar: "Silvana Pinto" (título no documento) ou "Silvana Mendes" (nome da pasta).
- 2025, 1º lugar: o texto estava cortado; a última frase incompleta ficou de fora.
- 2024: Ana Mendes não enviou material; Juliana Jacyntho e Moema Novais estão sem título de série.
- Fotos que talvez não sejam da série: croquis e retrato da Carol Menegatti (2026), imagem de layout de Leo Caldas (2025), fotos da residência de Silvana (2025), cópias repetidas em Ode e Bárbara Lissa (2025).
