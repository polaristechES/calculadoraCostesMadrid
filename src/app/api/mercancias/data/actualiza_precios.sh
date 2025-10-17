#!/bin/bash
# Script: actualiza_neumaticos.sh
# Objetivo:
# - Buscar en todos los CSV del directorio la fila
#   "Precio bruto neumaticos"
# - Cambiar su valor a 747.90
# - Mantener formato CSV original

for archivo in *.csv; do
    [ -f "$archivo" ] || continue
    echo "Procesando: $archivo"

    tmpfile=$(mktemp)

    awk -F',' '
        BEGIN { OFS="," }
        {
            gsub(/^[[:space:]]+|[[:space:]]+$/, "", $1)

            if ($1 == "Precio bruto neumaticos") {
                $2 = "747.90"
                $3 = ""
            }

            print $0
        }
    ' "$archivo" > "$tmpfile"

    mv "$tmpfile" "$archivo"
done
