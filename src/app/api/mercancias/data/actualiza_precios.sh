#!/bin/bash
# Script: actualiza_conductor.sh
# Objetivo:
# - Buscar en todos los CSV del directorio la fila:
#   "Retribucion 1 conductor mecanico"
# - Cambiar su valor (segunda columna) a 25574.30
# - Mantener formato CSV original

for archivo in *.csv; do
    [ -f "$archivo" ] || continue
    echo "Procesando: $archivo"

    tmpfile=$(mktemp)

    awk -F',' '
        BEGIN { OFS="," }
        {
            gsub(/^[[:space:]]+|[[:space:]]+$/, "", $1)

            if ($1 == "Retribucion 1 conductor mecanico") {
                $2 = "25574.30"
                $3 = ""
            }

            print $0
        }
    ' "$archivo" > "$tmpfile"

    mv "$tmpfile" "$archivo"
done
