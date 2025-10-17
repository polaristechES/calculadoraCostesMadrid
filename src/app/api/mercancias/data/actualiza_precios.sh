#!/bin/bash
# Script: actualiza_dieta.sh
# Objetivo:
# - Buscar en todos los CSV del directorio la fila
#   "Dieta media"
# - Cambiar su valor a 13.31
# - Mantener formato CSV original

for archivo in *.csv; do
    [ -f "$archivo" ] || continue
    echo "Procesando: $archivo"

    tmpfile=$(mktemp)

    awk -F',' '
        BEGIN { OFS="," }
        {
            gsub(/^[[:space:]]+|[[:space:]]+$/, "", $1)

            if ($1 == "Responsabilidad civil") {
                $2 = "2236.91"
                $3 = ""
            }

            print $0
        }
    ' "$archivo" > "$tmpfile"

    mv "$tmpfile" "$archivo"
done
