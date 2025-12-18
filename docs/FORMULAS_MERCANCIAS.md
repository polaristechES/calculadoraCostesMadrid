<div align="center">

# GUÍA DE FÓRMULAS
## Calculadora de Costes de Transporte de Mercancías

**Comunidad de Madrid - Observatorio de Costes del Transporte**

</div>

---

## ÍNDICE

1. [Introducción](#introducción)
2. [Estructura de Costes](#estructura-de-costes)
3. [Funciones Auxiliares](#funciones-auxiliares)
4. [Costes Fijos Anuales](#costes-fijos-anuales)
   - [Amortización](#1-coste-anual-de-amortización)
   - [Financiación](#2-coste-anual-de-financiación-sistema-francés)
   - [Personal](#3-coste-fijo-de-personal)
   - [Impuestos](#4-coste-fijo-de-impuestos-cargas-fiscales)
   - [Seguros](#5-coste-fijo-de-seguros)
5. [Costes Variables Anuales](#costes-variables-anuales)
   - [Combustible](#6-coste-variable-de-combustible)
   - [Dietas](#7-coste-variable-de-dietas)
   - [Neumáticos](#8-coste-variable-de-neumáticos)
   - [Mantenimiento](#9-coste-variable-de-mantenimiento-y-reparaciones)
   - [Peajes](#10-coste-variable-de-peajes)
6. [Costes Unitarios](#costes-unitarios)
7. [Cálculo del Coste por Servicio](#cálculo-del-coste-por-servicio)
8. [Guía Rápida de Uso](#guía-rápida-de-uso)
9. [Resumen de Fórmulas](#resumen-de-fórmulas)
10. [Diferencias con Transportes](#diferencias-con-calculadora-de-transportes)

---

## INTRODUCCIÓN

Esta guía describe las **fórmulas matemáticas** utilizadas en la Calculadora de Costes de Transporte de Mercancías de la Comunidad de Madrid.

### ¿Para qué sirve esta calculadora?

La calculadora permite a las empresas de transporte de mercancías:

- **Conocer el coste real** de cada servicio de transporte
- **Presupuestar servicios** de forma precisa y rentable
- **Negociar tarifas** con datos objetivos
- **Identificar áreas de mejora** en la gestión de costes
- **Cumplir con la normativa** de costes mínimos

### ¿Cómo se estructuran los costes?

Los costes se dividen en tres grandes categorías:

| Tipo de Coste | ¿Qué incluye? | Ejemplos |
|---------------|---------------|----------|
| **Costes Fijos** | Gastos que no varían con la actividad | Amortización, financiación, personal, seguros |
| **Costes Variables** | Gastos proporcionales a la actividad | Combustible, neumáticos, mantenimiento |
| **Costes Indirectos** | Gastos de estructura empresarial | Administración, oficinas, beneficio |

---

## ESTRUCTURA DE COSTES

El coste total del servicio se compone de:

**COSTES FIJOS:**
- Amortización (Cabeza tractora + Semirremolque)
- Financiación (Sistema Francés)
- Personal (Salario + SS + Plus)
- Cargas Fiscales (VTM, ITV, IAE, Tacógrafo...)
- Seguros (RC, Mercancía, Vehículo)

**COSTES VARIABLES:**
- Combustible
- Dietas
- Neumáticos
- Mantenimiento
- Peajes

**COSTES INDIRECTOS:**
- Administración, estructura, beneficio

---

## FUNCIONES AUXILIARES

### Precio Neto

#### ¿Qué es?
El precio neto es el **precio real de adquisición** después de aplicar los descuentos comerciales que ofrecen los fabricantes o concesionarios.

#### Fórmula

> **Precio Neto** = Precio Bruto × (1 - Descuento/100)

#### Parámetros

| Parámetro | ¿Qué es? | Unidad | Valor típico |
|-----------|----------|--------|--------------|
| `Precio Bruto` | Precio de tarifa sin IVA | € | 80.000 - 150.000 € |
| `Descuento` | Descuento comercial aplicado | % | 3 - 10 % |

#### Ejemplo práctico

> **Datos**: Precio bruto = 102.504 €, Descuento = 5.5%

```
Precio Neto = 102.504 × (1 - 5.5/100) = 102.504 × 0.945 = 96.866,28 €
```

> **Interpretación**: El precio real de compra es **96.866,28 €**.

---

## COSTES FIJOS ANUALES

Los costes fijos son aquellos que la empresa debe pagar **independientemente de la actividad** del vehículo. Se producen aunque el camión esté parado.

---

### 1. Coste Anual de Amortización

#### ¿Qué es?
La amortización representa la **pérdida de valor del vehículo** con el paso del tiempo. Permite "recuperar" la inversión inicial distribuyéndola a lo largo de la vida útil.

> En mercancías se considera el **valor residual**: el valor que tendrá el vehículo al final de su vida útil (cuando se venda como usado).

#### Fórmula

> **Amortización** = (Precio Neto × (1 - Valor Residual%)) / Vida Útil (años)
>
> **Amortización Total** = Amort. Cabeza + Amort. Semirremolque

#### Parámetros

| Parámetro | ¿Qué es? | Unidad | Valor típico |
|-----------|----------|--------|--------------|
| `Precio Neto` | Precio tras descuento | € | 80.000 - 120.000 € |
| `Valor Residual` | % del precio que conserva al final | % | 10 - 20 % |
| `Vida Útil` | Años de uso previsto | años | 6 - 12 años |

#### Ejemplo práctico

> **Datos Cabeza Tractora**: Precio neto = 96.866 €, Valor residual = 20%, Vida útil = 6 años

```
Amortización Cabeza = (96.866 × (1 - 0.20)) / 6 = 77.493 / 6 = 12.915,47 €/año
```

> **Datos Semirremolque**: Precio neto = 32.717 €, Valor residual = 15%, Vida útil = 8 años

```
Amortización Semi = (32.717 × (1 - 0.15)) / 8 = 27.809 / 8 = 3.476,18 €/año
```

> **Total**: 12.915,47 + 3.476,18 = **16.391,65 €/año**

---

### 2. Coste Anual de Financiación (Sistema Francés)

#### ¿Qué es?
Si el vehículo se compra con **préstamo o leasing**, este coste representa la cuota anual que se paga. Se utiliza el **sistema francés** (cuotas constantes), que es el más habitual en financiación de vehículos.

#### Fórmula

> **Cuota Anual** = (Cuantía × TAE/100) / (1 - (1 + TAE/100)^(-Plazo))

#### Parámetros

| Parámetro | ¿Qué es? | Unidad | Valor típico |
|-----------|----------|--------|--------------|
| `Cuantía` | Cantidad financiada (% del precio total) | € | 60 - 80 % del precio |
| `TAE` | Tasa Anual Equivalente | % | 4 - 8 % |
| `Plazo` | Duración del préstamo | años | 4 - 7 años |

#### Ejemplo práctico

> **Datos**: Precio total = 129.583 €, % a financiar = 70%, TAE = 5.8%, Plazo = 5 años

```
Cuantía = 129.583 × 0.70 = 90.708,10 €

Cuota Anual = (90.708 × 0.058) / (1 - (1.058)^(-5))
            = 5.261,07 / (1 - 0.7537)
            = 5.261,07 / 0.2463
            = 21.362,40 €/año
```

> **Interpretación**: Se pagan **21.362,40 €/año** durante 5 años.

---

### 3. Coste Fijo de Personal

#### ¿Qué es?
Es el **coste laboral completo** del conductor para la empresa, incluyendo:
- Salario bruto
- Cotizaciones a la Seguridad Social (a cargo de la empresa)
- Plus de asistencia u otros complementos

#### Fórmula

> **Coste Personal** = Salario + (Salario × SS%) + Plus

#### Parámetros

| Parámetro | ¿Qué es? | Unidad | Valor típico |
|-----------|----------|--------|--------------|
| `Salario` | Retribución bruta anual | €/año | 22.000 - 28.000 € |
| `SS%` | Cotización SS empresa | % | 30 - 40 % |
| `Plus` | Complementos adicionales | €/año | 0 - 2.000 € |

#### Ejemplo práctico

> **Datos**: Salario = 24.902 €, SS = 39.4%, Plus = 0 €

```
Coste Personal = 24.902 + (24.902 × 0.394) + 0
               = 24.902 + 9.811,39
               = 34.713,39 €/año
```

> **Interpretación**: El conductor cuesta a la empresa **34.713,39 €/año**.

---

### 4. Coste Fijo de Impuestos (Cargas Fiscales)

#### ¿Qué es?
Son los **impuestos y tasas obligatorias** que debe pagar el vehículo anualmente para poder circular y realizar transporte.

#### Fórmula

> **Cargas Fiscales** = Visado + IVTM + ITV + IAE + Tacógrafo + ATP + ADR

#### Parámetros

| Parámetro | ¿Qué es? | Valor típico |
|-----------|----------|--------------|
| `Visado` | Visado autorización de transporte | 44 € |
| `IVTM` | Impuesto Vehículos Tracción Mecánica | 200 - 500 € |
| `ITV` | Inspección Técnica de Vehículos | 80 - 150 € |
| `IAE` | Impuesto Actividades Económicas | 0 - 500 € |
| `Tacógrafo` | Revisión periódica tacógrafo | 50 - 80 € |
| `ATP` | Certificado ATP (si transporta perecederos) | 0 - 200 € |
| `ADR` | Certificado ADR (si transporta mercancías peligrosas) | 0 - 300 € |

#### Ejemplo práctico

> **Datos**: Visado = 44€, IVTM = 398,92€, ITV = 116,60€, IAE = 0€, Tacógrafo = 61,68€

```
Cargas Fiscales = 44 + 398,92 + 116,60 + 0 + 61,68 + 0 + 0 = 621,20 €/año
```

---

### 5. Coste Fijo de Seguros

#### ¿Qué es?
Son las **pólizas de seguro obligatorias y voluntarias** necesarias para el transporte de mercancías.

#### Fórmula

> **Coste Seguros** = Seguro Vehículo + Seguro Mercancía + Responsabilidad Civil

#### Parámetros

| Parámetro | ¿Qué es? | Valor típico |
|-----------|----------|--------------|
| `Seguro Vehículo` | Obligatorio + terceros o todo riesgo | 2.500 - 5.000 € |
| `Seguro Mercancía` | Cobertura de la carga transportada | 500 - 1.500 € |
| `RC` | Responsabilidad Civil del transportista | 1.500 - 3.000 € |

#### Ejemplo práctico

> **Datos**: Seguro vehículo = 2.982€, Mercancía = 664€, RC = 2.178€

```
Coste Seguros = 2.982 + 664 + 2.178 = 5.824 €/año
```

---

## COSTES VARIABLES ANUALES

Los costes variables son aquellos que **aumentan con la actividad** del vehículo. Cuantos más kilómetros se recorran o más servicios se realicen, mayor será el gasto.

---

### 6. Coste Variable de Combustible

#### ¿Qué es?
Es el **gasto total en gasóleo** para todo el año, calculado según los kilómetros previstos, el consumo del vehículo y el precio del combustible (con descuento por compra en gasolineras de red).

#### Fórmula

> **Coste Combustible** = (Km/100) × Consumo × Precio Neto
>
> **Precio Neto** = Precio Bruto × (1 - Descuento/100)

#### Parámetros

| Parámetro | ¿Qué es? | Unidad | Valor típico |
|-----------|----------|--------|--------------|
| `Km` | Kilometraje anual previsto | km/año | 50.000 - 120.000 km |
| `Consumo` | Consumo medio del vehículo | L/100km | 28 - 38 L |
| `Precio Bruto` | Precio gasóleo profesional sin IVA | €/L | 1.20 - 1.50 € |
| `Descuento` | Descuento por tarjeta/red | % | 2 - 5 % |

#### Ejemplo práctico

> **Datos**: 57.500 km/año, Consumo = 33.5 L/100km, Precio = 1.31 €/L, Descuento = 3%

```
Precio Neto = 1.31 × (1 - 0.03) = 1.2707 €/L

Coste Combustible = (57.500/100) × 33.5 × 1.2707
                  = 575 × 33.5 × 1.2707
                  = 24.479,79 €/año
```

> **Interpretación**: El gasto anual en combustible es **24.479,79 €**.

---

### 7. Coste Variable de Dietas

#### ¿Qué es?
Son los **gastos de manutención del conductor** cuando pernocta fuera o realiza comidas durante los servicios.

#### Fórmula

> **Coste Dietas** = Dieta Media × Número de Días

#### Parámetros

| Parámetro | ¿Qué es? | Unidad | Valor típico |
|-----------|----------|--------|--------------|
| `Dieta Media` | Importe medio diario | €/día | 10 - 20 € |
| `Número de Días` | Días con derecho a dieta | días/año | 100 - 200 días |

#### Ejemplo práctico

> **Datos**: Dieta media = 12.96 €/día, Días = 165

```
Coste Dietas = 12.96 × 165 = 2.138,40 €/año
```

---

### 8. Coste Variable de Neumáticos

#### ¿Qué es?
Representa el **desgaste de los neumáticos** a lo largo del año, calculado según los kilómetros recorridos y la vida útil de cada neumático.

#### Fórmula

> **Coste Neumáticos** = (Km / Vida Útil) × Cantidad × Precio Neto
>
> **Precio Neto** = Precio Bruto × (1 - Descuento/100)

#### Parámetros

| Parámetro | ¿Qué es? | Unidad | Valor típico |
|-----------|----------|--------|--------------|
| `Km` | Kilometraje anual | km/año | 50.000 - 120.000 km |
| `Vida Útil` | Duración de cada neumático | km | 80.000 - 120.000 km |
| `Cantidad` | Número total de neumáticos | unidades | 6 - 12 |
| `Precio Bruto` | Precio de cada neumático | € | 400 - 800 € |
| `Descuento` | Descuento por volumen | % | 3 - 10 % |

#### Ejemplo práctico

> **Datos**: 57.500 km/año, Vida útil = 103.333 km, 12 neumáticos, Precio = 705.57 €, Descuento = 7%

```
Precio Neto = 705.57 × (1 - 0.07) = 656.18 €

Coste Neumáticos = (57.500 / 103.333) × 12 × 656.18
                 = 0.5565 × 12 × 656.18
                 = 4.381,16 €/año
```

---

### 9. Coste Variable de Mantenimiento y Reparaciones

#### ¿Qué es?
Incluye todos los gastos de **mantenimiento preventivo y reparaciones** (aceite, filtros, frenos, averías, etc.), expresados como coste por kilómetro.

#### Fórmula

> **Coste Mantenimiento** = Km Anuales × Coste por Km

#### Parámetros

| Parámetro | ¿Qué es? | Unidad | Valor típico |
|-----------|----------|--------|--------------|
| `Km Anuales` | Kilometraje anual previsto | km/año | 50.000 - 120.000 km |
| `Coste por Km` | Coste medio de mantenimiento | €/km | 0.03 - 0.08 € |

#### Ejemplo práctico

> **Datos**: 57.500 km/año, Coste = 0.04 €/km

```
Coste Mantenimiento = 57.500 × 0.04 = 2.300 €/año
```

---

### 10. Coste Variable de Peajes

#### ¿Qué es?
Es el gasto en **autopistas y vías de peaje** para los servicios que las utilizan.

#### Fórmula

> **Servicios Anuales** = Servicios/día × Días de actividad
>
> **Coste Peajes** = Servicios × Coste Medio × (% con peaje)

#### Parámetros

| Parámetro | ¿Qué es? | Unidad | Valor típico |
|-----------|----------|--------|--------------|
| `Servicios/día` | Servicios diarios por vehículo | servicios/día | 2 - 6 |
| `Días actividad` | Días de trabajo al año | días/año | 200 - 250 |
| `Coste Medio` | Coste medio de peaje por servicio | €/servicio | 5 - 15 € |
| `% con peaje` | Servicios que usan autopista | % | 5 - 30 % |

#### Ejemplo práctico

> **Datos**: 4.56 servicios/día, 221 días, Coste medio = 8.30 €, 12.33% con peaje

```
Servicios Anuales = 4.56 × 221 = 1.007,76 servicios/año

Coste Peajes = 1.007,76 × 8.30 × 0.1233 = 1.031,28 €/año
```

---

## COSTES UNITARIOS

Una vez calculados los costes fijos y variables anuales totales, se calculan los **costes unitarios** que permiten conocer cuánto cuesta operar el vehículo por cada unidad de tiempo o distancia.

---

### Coste por Día

#### ¿Qué es?
Es el coste fijo diario de tener el vehículo operativo. Representa cuánto cuesta cada día de actividad del vehículo, independientemente de los kilómetros recorridos.

#### Fórmula

> **Coste Fijo por Día** = Costes Fijos Totales / Días de Actividad

#### Parámetros

| Parámetro | ¿Qué es? | Unidad | Valor típico |
|-----------|----------|--------|--------------|
| `Costes Fijos Totales` | Suma de amortización, financiación, personal, impuestos y seguros | €/año | 60.000 - 90.000 € |
| `Días de Actividad` | Días laborables que trabaja el vehículo | días/año | 200 - 250 días |

#### Ejemplo práctico

> **Datos**: Costes fijos totales = 78.900 €/año, Días de actividad = 221 días

```
Coste por Día = 78.900 / 221 = 357,01 €/día
```

> **Interpretación**: Cada día que el vehículo está operativo cuesta **357,01 €** en costes fijos.

---

### Coste por Hora

#### ¿Qué es?
Es el coste fijo por hora de actividad. Se utiliza principalmente para presupuestar servicios cuando se conoce la duración en horas.

#### Fórmula

> **Horas Anuales** = Días de Actividad × 8 horas/día
>
> **Coste Fijo por Hora** = Costes Fijos Totales / Horas Anuales

#### Parámetros

| Parámetro | ¿Qué es? | Unidad | Valor típico |
|-----------|----------|--------|--------------|
| `Costes Fijos Totales` | Suma de todos los costes fijos anuales | €/año | 60.000 - 90.000 € |
| `Días de Actividad` | Días de trabajo al año | días/año | 200 - 250 días |

#### Ejemplo práctico

> **Datos**: Costes fijos totales = 78.900 €/año, Días de actividad = 221 días

```
Horas Anuales = 221 × 8 = 1.768 horas/año

Coste por Hora = 78.900 / 1.768 = 44,63 €/hora
```

> **Interpretación**: Cada hora de actividad cuesta **44,63 €** en costes fijos.

---

### Coste por Kilómetro

#### ¿Qué es?
Es el coste total (fijos + variables) de recorrer un kilómetro. Es la métrica más utilizada para comparar la eficiencia entre vehículos y para presupuestar servicios de larga distancia.

#### Fórmula

> **Coste Total por Km** = (Costes Fijos Totales + Costes Variables Totales) / Km Anuales

También se pueden calcular por separado:

> **Coste Fijo por Km** = Costes Fijos Totales / Km Anuales
>
> **Coste Variable por Km** = Costes Variables Totales / Km Anuales

#### Parámetros

| Parámetro | ¿Qué es? | Unidad | Valor típico |
|-----------|----------|--------|--------------|
| `Costes Fijos Totales` | Suma de todos los costes fijos | €/año | 60.000 - 90.000 € |
| `Costes Variables Totales` | Suma de todos los costes variables | €/año | 30.000 - 50.000 € |
| `Km Anuales` | Kilómetros recorridos en el año | km/año | 50.000 - 120.000 km |

#### Ejemplo práctico

> **Datos**: Costes fijos = 78.900 €, Costes variables = 34.500 €, Km anuales = 57.500 km

```
Coste Fijo por Km = 78.900 / 57.500 = 1,37 €/km

Coste Variable por Km = 34.500 / 57.500 = 0,60 €/km

Coste Total por Km = (78.900 + 34.500) / 57.500 = 113.400 / 57.500 = 1,97 €/km
```

> **Interpretación**: Cada kilómetro recorrido cuesta **1,97 €** (1,37 € fijos + 0,60 € variables).

---

## CÁLCULO DEL COSTE POR SERVICIO

Una vez calculados todos los costes anuales, se sigue este proceso para obtener el **coste de un servicio específico**:

---

### PASO 1: Sumar los costes anuales totales

> **COSTES FIJOS TOTALES** = Amortización + Financiación + Personal + Impuestos + Seguros + Otros gastos fijos
>
> **COSTES VARIABLES TOTALES** = Combustible + Dietas + Neumáticos + Mantenimiento + Peajes

---

### PASO 2: Calcular los costes unitarios

> **Horas Anuales** = Días de actividad × 8 horas/día
>
> **COSTE FIJO POR HORA** = Costes Fijos Totales / Horas Anuales
>
> **COSTE VARIABLE POR KM** = Costes Variables / Km Anuales

---

### PASO 3: Calcular los costes del servicio

> **Coste Fijo Servicio** = Coste/Hora × Horas del servicio
>
> **Coste Variable Servicio** = Coste/Km × Km del servicio
>
> **COSTES DIRECTOS** = Coste Fijo + Coste Variable

---

### PASO 4: Añadir los costes indirectos

> **COSTE TOTAL SERVICIO** = Costes Directos + Costes Indirectos

---

### EJEMPLO COMPLETO

**Datos del vehículo (anuales):**
- Costes fijos totales: 78.900 €/año
- Costes variables totales: 34.500 €/año
- Días de actividad: 221 días
- Kilometraje anual: 57.500 km

**Datos del servicio:**
- Duración: 8 horas
- Distancia: 350 km
- Costes indirectos: 45 €

**Cálculo:**

| Paso | Operación | Resultado |
|:----:|-----------|-----------|
| 1 | Horas anuales = 221 × 8 | **1.768 horas/año** |
| 2 | Coste fijo/hora = 78.900 / 1.768 | **44,63 €/hora** |
| 3 | Coste variable/km = 34.500 / 57.500 | **0,60 €/km** |
| 4 | Coste fijo servicio = 44,63 × 8 | **357,04 €** |
| 5 | Coste variable servicio = 0,60 × 350 | **210,00 €** |
| 6 | Costes directos = 357,04 + 210,00 | **567,04 €** |
| 7 | **COSTE TOTAL** = 567,04 + 45 | **612,04 €** |

> **Resultado**: El coste total del servicio es **612,04 €**


## RESUMEN DE FÓRMULAS

### Costes Fijos

| Concepto | Fórmula | Resultado |
|----------|---------|-----------|
| Amortización | `(Precio × (1 - %Residual)) / Años` | €/año |
| Financiación | `(Cuantía × TAE) / (1 - (1+TAE)^(-Plazo))` | €/año |
| Personal | `Salario + (Salario × %SS) + Plus` | €/año |
| Impuestos | `Visado + IVTM + ITV + IAE + Tacógrafo...` | €/año |
| Seguros | `Vehículo + Mercancía + RC` | €/año |

### Costes Variables

| Concepto | Fórmula | Resultado |
|----------|---------|-----------|
| Combustible | `(Km/100) × Consumo × Precio Neto` | €/año |
| Dietas | `Dieta Media × Días` | €/año |
| Neumáticos | `(Km/Vida) × Cantidad × Precio Neto` | €/año |
| Mantenimiento | `Km × Coste/km` | €/año |
| Peajes | `Servicios × Coste × %con peaje` | €/año |

### Coste del Servicio

| Paso | Fórmula |
|------|---------|
| Coste/hora | `Costes Fijos Totales / Horas Anuales` |
| Coste/km | `Costes Variables Totales / Km Anuales` |
| Servicio | `(Coste/hora × Horas) + (Coste/km × Km) + Indirectos` |

