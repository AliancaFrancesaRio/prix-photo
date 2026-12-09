#!/bin/bash
# Prepara as fotos baixadas do Drive e coloca cada uma na pasta certa de imagens/.
#
# Uso:  bash scripts/preparar_fotos.sh ~/Downloads/fotos-prix-photo
#
# A pasta indicada deve conter as pastas dos artistas com os nomes que têm no Drive
# (ex.: "Caio Rosa", "2º lugar - Ode"). O script:
#   - converte tudo para .jpg (aceita .png, .tif, .tiff, .heic, .webp);
#   - reduz para no máximo 2200 px no lado maior (ideal para o site);
#   - nomeia 01.jpg, 02.jpg... e guarda em imagens/<ano>/<artista>/.
# Pastas que já têm fotos são puladas. No Mac usa o `sips`, que já vem instalado.

set -u
LADO=2200
RAIZ="$(cd "$(dirname "$0")/.." && pwd)"
ORIGEM="${1:-}"

if [ -z "$ORIGEM" ] || [ ! -d "$ORIGEM" ]; then
  echo "Indique a pasta com as fotos baixadas. Exemplo:"
  echo "  bash scripts/preparar_fotos.sh ~/Downloads/fotos-prix-photo"
  exit 1
fi
if ! command -v sips >/dev/null 2>&1; then
  echo "Este script usa o comando 'sips', que existe no Mac."
  exit 1
fi

destino_de() {
  case "$1" in
    *lugar*Silvana*)            echo "2025/1-silvana-pinto" ;;
    *lugar*Ode*)                echo "2025/2-ode-da-silva" ;;
    *Lissa*)                    echo "2025/3-barbara-lissa" ;;
    *Leonardo*|*Caldas*)        echo "2025/publico-leo-caldas" ;;
    "Caio Rosa"*)               echo "2024/1-caio-rosa" ;;
    *Juliana*)                  echo "2024/3-juliana-jacyntho" ;;
    *ner\ Neves*)               echo "2024/4-jener-neves" ;;
    "Silvana Mendes"*)          echo "2024/5-silvana-mendes" ;;
    *Moema*)                    echo "2024/6-moema-novais" ;;
    *Menegatti*|*Ana\ Carolina*) echo "2026/1-ana-carolina-menegatti" ;;
    *Kons*)                     echo "2026/2-luiza-kons" ;;
    *exposi*)                   echo "2026/3-dariane-martiol" ;;
    *Helen*)                    echo "2026/publico-helen-salomao" ;;
    *)                          echo "" ;;
  esac
}

tem_imagem() {
  find "$1" -maxdepth 1 -type f \( -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.png' -o -iname '*.webp' \) 2>/dev/null | grep -q .
}

total=0
for pasta in "$ORIGEM"/*/; do
  [ -d "$pasta" ] || continue
  nome="$(basename "$pasta")"
  rel="$(destino_de "$nome")"
  if [ -z "$rel" ]; then
    echo "PULADA (não reconheci o nome): $nome"
    continue
  fi
  alvo="$RAIZ/imagens/$rel"
  mkdir -p "$alvo"
  if tem_imagem "$alvo"; then
    echo "PULADA (já tem fotos): imagens/$rel"
    continue
  fi
  n=0
  while IFS= read -r arq; do
    n=$((n+1))
    saida="$alvo/$(printf '%02d' "$n").jpg"
    maior=$(sips -g pixelWidth -g pixelHeight "$arq" 2>/dev/null | awk '/pixel/ {if ($2>m) m=$2} END {print m+0}')
    if [ "${maior:-0}" -gt "$LADO" ]; then
      sips -s format jpeg -s formatOptions 86 -Z "$LADO" "$arq" --out "$saida" >/dev/null 2>&1
    else
      sips -s format jpeg -s formatOptions 86 "$arq" --out "$saida" >/dev/null 2>&1
    fi
    if [ -f "$saida" ]; then
      echo "  $(basename "$arq")  ->  imagens/$rel/$(basename "$saida")"
    else
      n=$((n-1))
      echo "  FALHOU: $arq"
    fi
  done < <(find "$pasta" -type f \( -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.png' -o -iname '*.tif' -o -iname '*.tiff' -o -iname '*.heic' -o -iname '*.webp' \) ! -name '._*' | (sort -V 2>/dev/null || sort))
  echo "OK: $nome  ->  imagens/$rel ($n fotos)"
  total=$((total+n))
done
echo "Pronto: $total fotos preparadas. Confira as pastas em imagens/ antes de enviar."
