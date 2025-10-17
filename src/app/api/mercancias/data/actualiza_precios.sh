#!/bin/bash

# Multiplica los valores de "Precio venta sin IVA" en todos los CSV del directorio.
# Factor = 1 + 0.0580000085

factor=1.0580000085

for archivo in *.csv; do
    [ -f "$archivo" ] || continue
    echo "Procesando: $archivo"

    tmpfile=$(mktemp)

    awk -v factor="$factor" '
        BEGIN { OFS="," }
        {
            # Si la línea comienza con "Precio venta sin IVA,"
            if ($0 ~ /^Precio venta sin IVA,/) {
                split($0, a, ",")
                printf "%s", a[1]

                for (i=2; i<=length(a); i++) {
                    if (a[i] ~ /^[0-9.]+$/) {
                        nuevo = a[i] * factor
                        # Redondeo clásico a 2 decimales:
                        nuevo = int(nuevo * 100 + 0.5) / 100
                        # Aseguramos formato con 2 decimales
                        printf ",%.2f", nuevo
                    } else {
                        printf ",%s", a[i]
                    }
                }
                printf "\n"
            } else {
                print $0
            }
        }
    ' "$archivo" > "$tmpfile"

    mv "$tmpfile" "$archivo"
done
