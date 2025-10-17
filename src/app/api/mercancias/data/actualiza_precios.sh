#!/bin/bash
# Script: actualiza_gasoleo.sh
# Objetivo:
# - Buscar en todos los CSV del directorio la fila
#   "Precio bruto gasoleo"
# - Cambiar su valor a 1.10
# - Mantener formato CSV original

for archivo in *.csv; do
    [ -f "$archivo" ] || continue
    echo "Procesando: $archivo"

    tmpfile=$(mktemp)

    awk -F',' '
        BEGIN { OFS="," }
        {
            gsub(/^[[:space:]]+|[[:space:]]+$/, "", $1)

            if ($1 == "Precio bruto gasoleo") {
                $2 = "1.10"
                $3 = ""
            }

            print $0
        }
    ' "$archivo" > "$tmpfile"

    mv "$tmpfile" "$archivo"
done
