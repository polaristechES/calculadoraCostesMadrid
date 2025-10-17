#!/bin/bash
# Script: actualiza_seguro_mercancia.sh
# Objetivo:
# - Multiplicar el valor de "Seguro mercancia" por 1.0269944746
# - Redondear a 2 decimales
# - Mantener formato CSV original

factor=1.0270013814

for archivo in *.csv; do
    [ -f "$archivo" ] || continue
    echo "Procesando: $archivo"

    tmpfile=$(mktemp)

    awk -F',' -v factor="$factor" '
        BEGIN { OFS="," }
        {
            gsub(/^[[:space:]]+|[[:space:]]+$/, "", $1)

            if ($1 == "Seguro obligatorio + terceros" && $2 ~ /^[0-9.]+$/) {
                nuevo = $2 * factor
                # Redondeo clásico a 2 decimales
                nuevo = int(nuevo * 100 + 0.5) / 100
                $2 = sprintf("%.2f", nuevo)
            }

            print $0
        }
    ' "$archivo" > "$tmpfile"

    mv "$tmpfile" "$archivo"
done
