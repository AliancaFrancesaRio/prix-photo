#!/usr/bin/env python3
"""Lê as pastas em imagens/ e escreve a lista de fotos em dados/fotos.js.

Uso:  python3 scripts/gerar_fotos.py
      --otimizar  reduz fotos muito grandes (usado só na publicação automática;
                  requer a biblioteca Pillow e altera os arquivos da cópia local)
"""
import json, re, sys
from pathlib import Path
from urllib.parse import quote

RAIZ = Path(__file__).resolve().parent.parent
IMAGENS = RAIZ / "imagens"
ACEITOS = {".jpg", ".jpeg", ".png", ".webp", ".gif"}
RECUSADOS = {".heic", ".heif", ".tif", ".tiff", ".psd", ".raw", ".cr2", ".nef", ".pdf"}
LADO_MAXIMO = 2200


def ordem(p):
    return [int(t) if t.isdigit() else t for t in re.split(r"(\d+)", p.name.lower())]


def otimizar(arquivo):
    from PIL import Image, ImageOps
    if arquivo.suffix.lower() == ".gif":
        return
    with Image.open(arquivo) as original:
        if max(original.size) <= LADO_MAXIMO:
            return
        perfil = original.info.get("icc_profile")  # preserva as cores do artista
        img = ImageOps.exif_transpose(original)
        img.thumbnail((LADO_MAXIMO, LADO_MAXIMO), Image.LANCZOS)
        img.save(arquivo, quality=86, icc_profile=perfil)


def main():
    fotos = {}
    for pasta in sorted(IMAGENS.glob("*/*")):
        if not pasta.is_dir() or pasta.parent.name == "geral":
            continue
        lista = []
        for arquivo in sorted(pasta.iterdir(), key=ordem):
            ext = arquivo.suffix.lower()
            if arquivo.name.startswith("."):
                continue
            if ext in RECUSADOS:
                print(f"AVISO: formato não aceito, converta para .jpg: {arquivo.relative_to(RAIZ)}")
            if ext not in ACEITOS:
                continue
            if "--otimizar" in sys.argv:
                otimizar(arquivo)
            lista.append(quote(arquivo.relative_to(RAIZ).as_posix()))
        if lista:
            fotos[pasta.relative_to(IMAGENS).as_posix()] = lista
    saida = "// Gerado por scripts/gerar_fotos.py. Não edite à mão.\nwindow.FOTOS = "
    (RAIZ / "dados" / "fotos.js").write_text(saida + json.dumps(fotos, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
    print(f"{sum(map(len, fotos.values()))} fotos em {len(fotos)} pastas.")


if __name__ == "__main__":
    main()
