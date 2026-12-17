<div align="center">

# GUÍA DE FÓRMULAS
## Calculadora de Costes de Transporte de Viajeros

**Comunidad de Madrid - Observatorio de Costes del Transporte**

*Actualizado OCT_26: valores AETRAM (COVIMAD Julio 2026) actualizados con los índices de ACOTRAVI nº 47 (Octubre 2026)*

</div>

---

## ÍNDICE

1. [Introducción](#introducción)
2. [Categorías de vehículo](#categorías-de-vehículo)
3. [Estructura de Costes](#estructura-de-costes)
4. [Costes por Kilómetro](#costes-por-kilómetro)
5. [Costes por Hora](#costes-por-hora)
6. [Costes Indirectos](#costes-indirectos)
7. [Toma y Deje](#toma-y-deje)
8. [Cálculo del Coste Total del Servicio](#cálculo-del-coste-total-del-servicio)
9. [Resumen de Fórmulas](#resumen-de-fórmulas)
10. [Actualización trimestral (ACOTRAVI)](#actualización-trimestral-acotravi)

---

## INTRODUCCIÓN

Esta guía describe las **fórmulas matemáticas** utilizadas en la Calculadora de Costes de Transporte de Viajeros de la Comunidad de Madrid, actualizadas en JUL_26 para alinearse con los Estudios Internos de AETRAM (documento COVIMAD Julio 2026).

---

## CATEGORÍAS DE VEHÍCULO

Las categorías de la calculadora se ajustaron en JUL_26 a los cortes exactos que usa AETRAM por número de plazas:

| Categoría |
|---|
| 10 a 25 plazas |
| 26 a 38 plazas |
| 39 a 55 plazas |
| Más de 55 plazas |

---

## ESTRUCTURA DE COSTES

El coste total del servicio se compone de:

**COSTES POR KILÓMETRO** (no llevan recargo de costes indirectos):
- Combustible
- Mantenimiento (reparaciones y conservación)
- Neumáticos
- Disolución de urea / AdBlue

**COSTES POR HORA** (llevan el 100% del recargo de costes indirectos):
- Personal (conductor)
- Seguros
- Amortización (con valor residual)
- Financiación
- Costes fiscales
- Costes indirectos (administración, estructura, beneficio)

**TOMA Y DEJE**: cantidad fija (1,5 horas / 30 km) que se suma a todo servicio, en sustitución del antiguo "km de posicionamiento" introducido manualmente.

---

## COSTES POR KILÓMETRO

### 1. Combustible (€/km)
```
Coste Combustible = Precio/L × (Consumo/100)
```

### 2. Mantenimiento (€/km)
```
Coste Mantenimiento = Gasto Anual de reparaciones y conservación / Km Anuales
```

### 3. Neumáticos (€/km)
```
Coste Neumáticos = (Precio × Cantidad) / Vida Útil
```

### 4. Disolución de urea / AdBlue (€/km) — NUEVO JUL_26
```
Coste Urea = Coste anual de urea / Km Anuales
```

---

## COSTES POR HORA

### 5. Conductor (€/h)
```
Coste Conductor = Salario Anual / Horas Anuales
```

### 6. Seguro (€/h)
```
Coste Seguro = Prima Anual / Horas Anuales
```

### 7. Amortización (€/h) — ACTUALIZADO JUL_26
Ahora se descuenta el **valor residual del vehículo (20%)** antes de amortizar:
```
Base Amortizable = Coste Adquisición × (1 − Valor Residual %)
Coste Amortización = Base Amortizable / (Vida Útil × Horas Anuales)
```

### 8. Costes fiscales (€/h) — NUEVO JUL_26
```
Coste Fiscal = Costes fiscales anuales / Horas Anuales
```

### 9. Financiación (€/h) — ACTUALIZADO JUL_26

Para las 4 categorías estándar (con los datos de fábrica sin personalizar), se usa el
**valor exacto publicado por AETRAM** en COVIMAD Julio 2026.

Si el usuario personaliza los datos del vehículo (precio, TAE, plazo, vida útil o valor
residual), se usa una fórmula aproximada (ajuste ~99,7-99,8% sobre los datos oficiales
de AETRAM), reconstruida por ingeniería inversa a partir del sistema de amortización
francés (cuota constante):

```
Importe financiado = Coste Adquisición × (1 − Valor Residual %)

Cuota anual = Importe financiado × TAE / (1 − (1 + TAE)^−Plazo)

Interés total = (Cuota anual × Plazo) − Importe financiado

Financiación anual = Interés total / (2 × Plazo)

Coste Financiación = Financiación anual / Horas Anuales
```

> ⚠️ Cuando se usa la fórmula aproximada, la calculadora avisa al usuario de que la cifra
> puede diferir ligeramente (hasta ~3,7% en casos extremos) de la que daría AETRAM.

---

## COSTES INDIRECTOS

**ACTUALIZADO JUL_26**: los costes indirectos (administración, estructura, beneficio — 15% fijo
para las 4 categorías) ya **no se aplican como una división final** sobre el coste total.
Ahora se calculan sobre el conjunto de costes directos anuales (horarios + kilométricos) pero
se cargan **íntegramente al coste por hora**; el coste por km queda limpio de indirectos.

```
Costes Directos Anuales = (Coste/hora directo × Horas Anuales) + (Coste/km × Km Anuales)

Indirectos Anuales = Costes Directos Anuales × % Costes Indirectos

Coste Indirectos (€/h) = Indirectos Anuales / Horas Anuales
```

---

## TOMA Y DEJE

**NUEVO JUL_26**: sustituye al antiguo "Km de posicionamiento" que el usuario introducía
manualmente. AETRAM aplica una cantidad fija a todo servicio, con coste tanto en horas como
en kilómetros:

```
Horas Toma y Deje = 1,5 h
Km Toma y Deje = 30 km
```

---

## CÁLCULO DEL COSTE TOTAL DEL SERVICIO

**ACTUALIZADO JUL_26**: ya no existe la antigua división final `/(1 - %Generales)`.

```
Coste/hora total = Coste/hora directo (conductor + seguro + amortización + financiación + fiscal)
                    + Coste Indirectos (€/h)

Coste/km total   = Combustible + Mantenimiento + Neumáticos + Urea   (sin indirectos)

Horas del servicio = Horas trayecto + 1,5 (Toma y Deje)
Km del servicio     = Km trayecto + 30 (Toma y Deje)

COSTE TOTAL = (Coste/hora total × Horas del servicio) + (Coste/km total × Km del servicio)
```

### EJEMPLO (categoría > 55 plazas, servicio de 6h y 250km)

- Coste/hora directo + indirectos: 52,56 €/h
- Coste/km: 0,83 €/km
- Horas del servicio: 6 + 1,5 = 7,5 h
- Km del servicio: 250 + 30 = 280 km

```
COSTE TOTAL = (52,56 × 6) + (0,83 × 250) + Toma y deje 103,68 = 315,36 + 207,50 + 103,68 = 626,54 €
```

> Con los valores redondeados a 2 decimales de la Tabla 1 del PDF (Toma y deje = 1,5 h × coste/hora + 30 km × coste/km = 103,68 €). La calculadora no redondea los costes unitarios y da 626,05 € para este mismo servicio.

---

## RESUMEN DE FÓRMULAS

### Costes por Kilómetro (sin indirectos)

| Concepto | Fórmula |
|----------|---------|
| Combustible | `Precio/L × (Consumo/100)` |
| Mantenimiento | `Gasto anual reparaciones / Km anuales` |
| Neumáticos | `(Precio × Cantidad) / Vida útil` |
| Urea/AdBlue | `Coste urea anual / Km anuales` |

### Costes por Hora (incluyen indirectos)

| Concepto | Fórmula |
|----------|---------|
| Conductor | `Salario anual / Horas anuales` |
| Seguro | `Prima anual / Horas anuales` |
| Amortización | `Coste × (1−Residual%) / (Vida útil × Horas)` |
| Financiación | Valor exacto AETRAM (4 categorías estándar) o fórmula francesa aproximada |
| Costes fiscales | `Costes fiscales anuales / Horas anuales` |
| Indirectos | `%Indirectos × (Directos/h × Horas + Directos/km × Km) / Horas` |

### Coste Total del servicio

| Concepto | Fórmula |
|----------|---------|
| **COSTE TOTAL** | `(Coste/hora total × (Horas + 1,5)) + (Coste/km total × (Km + 30))` |

---

## ACTUALIZACIÓN TRIMESTRAL (ACOTRAVI)

**NUEVO OCT_26**, a petición de AETRAM: los valores de partida de AETRAM (COVIMAD Julio 2026) se
actualizan cada trimestre con los porcentajes y criterios que publica el Ministerio en el
Observatorio de Costes del Transporte Discrecional de Viajeros en Autocar (ACOTRAVI, trimestral
desde 2025). Ni las fórmulas ni las hipótesis técnicas (horas, km, consumo, vida útil, valor
residual, plazo, % de indirectos) cambian: solo se actualizan los precios.

| Dato del CSV (`dataCovimad.csv`) | Criterio ACOTRAVI | Periodicidad |
|---|---|---|
| Coste adquisición vehículo | Variación del IPRI "fabricación de vehículos de motor" | Trimestral |
| TAE financiación | TAE del Banco de España (préstamos a sociedades no financieras) + 1 punto: se toma el interés que publica ACOTRAVI | Trimestral |
| Financiación anual AETRAM | Valor AETRAM × (fórmula con datos nuevos / fórmula con datos anteriores), para conservar el ajuste de AETRAM | Trimestral |
| Coste anual seguro | Variación del IPC "seguros de vehículos de motor" | Trimestral |
| Coste cada neumático | Variación del IPC "neumáticos" | Trimestral |
| Coste anual mantenimiento | Variación del IPC "mantenimiento y reparación de vehículos personales" | Trimestral |
| Coste disolución urea anual | Valor publicado por ACOTRAVI para cada categoría (coste anual sin IVA), que el Ministerio actualiza con el IPC "mantenimiento y reparación de vehículos personales" | Trimestral |
| Coste combustible (€/L) | Variación del precio medio del gasóleo (Ministerio para la Transición Ecológica) | Trimestral |
| Salario anual conductor | Variación media interanual del coste laboral por trabajador (ETCL, transporte terrestre) | Anual (primer observatorio del año) |
| Costes fiscales anuales | Variación interanual del IPC general | Anual (primer observatorio del año) |

### Actualización OCT_26 (ACOTRAVI nº 47, variaciones del 3er trimestre de 2026)

| Dato | Variación aplicada |
|---|---|
| Coste adquisición vehículo | +0,2 % (IPRI) |
| TAE financiación | 5,11 % → 5,63 % |
| Coste anual seguro | 0,0 % |
| Coste cada neumático | +0,2 % |
| Coste anual mantenimiento | +0,7 % |
| Coste disolución urea anual | Valor de ACOTRAVI nº 47: 240,61 / 407,49 / 655,87 / 873,19 € (10-25 / 26-38 / 39-55 / +55). Sustituye a los valores anteriores del CSV (236,64 / 480,62 / 773,55 / 920,45 €), que no coincidían con el PDF de julio |
| Coste combustible (€/L) | +19,95 % (gasóleo: 1,5626 €/L de media en junio → 1,8744 €/L a 1 de octubre): 1,39 → 1,67 €/L |
| Salario conductor y costes fiscales | Sin cambio (se actualizan en el primer observatorio de 2027) |

---

<div align="center">

## CONTACTO Y SOPORTE

**Observatorio de Costes del Transporte**  
Comunidad de Madrid

---

*Este documento es parte de la Calculadora de Costes de Transporte*  
*Actualizado OCT_26: valores AETRAM (COVIMAD Julio 2026) actualizados con los índices de ACOTRAVI nº 47 (Octubre 2026)*

</div>
