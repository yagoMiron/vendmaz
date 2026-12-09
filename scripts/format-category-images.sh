
#!/usr/bin/env bash

set -Eeuo pipefail

# ==========================================
# VENDMAZ — CATEGORY IMAGE PROCESSOR
# ==========================================

# Diretório padrão
TARGET_DIR="${1:-public/images/categories}"

# Definições de imagem
WIDTH=1200
HEIGHT=900
QUALITY=82
GRAVITY="${GRAVITY:-center}"

# FORCE=1 reprocessa até imagens já formatadas.
FORCE="${FORCE:-0}"

# ==========================================
# VERIFICAÇÕES
# ==========================================

if [[ ! -d "$TARGET_DIR" ]]; then
  echo "Erro: diretório não encontrado: $TARGET_DIR" >&2
  exit 1
fi

# Detectar versão do ImageMagick.
if command -v magick >/dev/null 2>&1; then
  IMAGEMAGICK=(magick)
  IDENTIFY=(magick identify)
elif command -v convert >/dev/null 2>&1 && command -v identify >/dev/null 2>&1; then
  IMAGEMAGICK=(convert)
  IDENTIFY=(identify)
else
  echo "Erro: ImageMagick não encontrado." >&2
  echo "Instale com: sudo apt install imagemagick" >&2
  exit 1
fi

# ==========================================
# DESCOBRIR IMAGENS
# ==========================================

shopt -s nullglob nocaseglob

FILES=(
  "$TARGET_DIR"/*.jpg
  "$TARGET_DIR"/*.jpeg
  "$TARGET_DIR"/*.png
  "$TARGET_DIR"/*.webp
)

if [[ ${#FILES[@]} -eq 0 ]]; then
  echo "Nenhuma imagem encontrada em $TARGET_DIR"
  exit 0
fi

# ==========================================
# PROCESSAMENTO
# ==========================================

PROCESSED=0
SKIPPED=0
FAILED=0

for INPUT in "${FILES[@]}"; do

  FILENAME="$(basename "$INPUT")"
  BASENAME="${INPUT%.*}"
  OUTPUT="${BASENAME}.jpg"
  TEMP="${BASENAME}.tmp.jpg"

  echo
  echo "------------------------------------------"
  echo "Imagem: $FILENAME"
  echo "------------------------------------------"

  # Identificar formato e dimensões.
  if ! INFO=$("${IDENTIFY[@]}" -format '%m %w %h' "$INPUT" 2>/dev/null); then
    echo "[ERRO] Não foi possível ler a imagem."
    FAILED=$((FAILED + 1))
    continue
  fi

  read -r FORMAT CURRENT_WIDTH CURRENT_HEIGHT <<< "$INFO"

  echo "Formato atual: $FORMAT"
  echo "Dimensões atuais: ${CURRENT_WIDTH}x${CURRENT_HEIGHT}"

  # Pular imagens que já atendem ao padrão.
  if [[ "$FORMAT" == "JPEG" ]] \
    && [[ "$CURRENT_WIDTH" == "$WIDTH" ]] \
    && [[ "$CURRENT_HEIGHT" == "$HEIGHT" ]] \
    && [[ "$FORCE" != "1" ]]; then

    echo "[SKIP] Imagem já está no padrão."
    SKIPPED=$((SKIPPED + 1))
    continue
  fi

  # Evitar conflito com outro arquivo já existente.
  if [[ "$INPUT" != "$OUTPUT" ]] \
    && [[ -e "$OUTPUT" ]] \
    && [[ "$FORCE" != "1" ]]; then

    echo "[SKIP] Já existe um arquivo de destino: $OUTPUT"
    echo "Revise o conflito antes de substituir."
    SKIPPED=$((SKIPPED + 1))
    continue
  fi

  echo "[PROCESSANDO] Aplicando formatação..."

  # Gerar JPEG temporário.
  if ! "${IMAGEMAGICK[@]}" "$INPUT" \
    -auto-orient \
    -resize "${WIDTH}x${HEIGHT}^" \
    -gravity "$GRAVITY" \
    -extent "${WIDTH}x${HEIGHT}" \
    -strip \
    -quality "$QUALITY" \
    "$TEMP"; then

    echo "[ERRO] Falha durante o processamento."
    rm -f "$TEMP"
    FAILED=$((FAILED + 1))
    continue
  fi

  # Validar arquivo gerado.
  if ! OUTPUT_INFO=$("${IDENTIFY[@]}" -format '%m %w %h' "$TEMP" 2>/dev/null); then
    echo "[ERRO] Arquivo de saída inválido."
    rm -f "$TEMP"
    FAILED=$((FAILED + 1))
    continue
  fi

  read -r OUT_FORMAT OUT_WIDTH OUT_HEIGHT <<< "$OUTPUT_INFO"

  if [[ "$OUT_FORMAT" != "JPEG" ]] \
    || [[ "$OUT_WIDTH" != "$WIDTH" ]] \
    || [[ "$OUT_HEIGHT" != "$HEIGHT" ]]; then

    echo "[ERRO] A imagem gerada não corresponde ao padrão esperado."
    rm -f "$TEMP"
    FAILED=$((FAILED + 1))
    continue
  fi

  # Substituir ou criar arquivo final.
  if mv -f "$TEMP" "$OUTPUT"; then
    echo "[OK] $OUTPUT"
    PROCESSED=$((PROCESSED + 1))
  else
    echo "[ERRO] Não foi possível salvar o arquivo."
    rm -f "$TEMP"
    FAILED=$((FAILED + 1))
  fi

done

# ==========================================
# RESUMO
# ==========================================

echo
echo "=========================================="
echo "PROCESSAMENTO FINALIZADO"
echo "=========================================="

echo "Processadas: $PROCESSED"
echo "Ignoradas:   $SKIPPED"
echo "Falhas:      $FAILED"

echo
echo "Diretório: $TARGET_DIR"

if [[ "$FAILED" -gt 0 ]]; then
  exit 1
fi
