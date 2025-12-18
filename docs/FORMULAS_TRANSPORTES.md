<div align="center">

# GUÍA DE FÓRMULAS
## Calculadora de Costes de Transporte de Viajeros

**Comunidad de Madrid - Observatorio de Costes del Transporte**

</div>

---

## ÍNDICE

1. [Introducción](#introducción)
2. [Estructura de Costes](#estructura-de-costes)
3. [Costes por Kilómetro](#costes-por-kilómetro)
   - [Combustible](#1-coste-de-combustible-por-km)
   - [Mantenimiento](#2-coste-de-mantenimiento-por-km)
   - [Neumáticos](#3-coste-de-neumáticos-por-km)
4. [Costes por Hora](#costes-por-hora)
   - [Personal (Conductor)](#4-coste-del-conductor-por-hora)
   - [Seguros](#5-coste-del-seguro-por-hora)
   - [Amortización](#6-coste-de-amortización-por-hora)
   - [Financiación](#7-coste-de-financiación-por-hora)
5. [Cálculo del Coste Total](#cálculo-del-coste-total-del-servicio)
6. [Guía Rápida de Uso](#guía-rápida-de-uso)
7. [Resumen de Fórmulas](#resumen-de-fórmulas)

---

## INTRODUCCIÓN

Esta guía describe las **fórmulas matemáticas** utilizadas en la Calculadora de Costes de Transporte de Viajeros de la Comunidad de Madrid.

### ¿Para qué sirve esta calculadora?

La calculadora permite a las empresas de transporte de viajeros:

- **Conocer el coste real** de cada servicio de transporte
- **Presupuestar servicios** de forma precisa y competitiva
- **Identificar áreas de mejora** en la gestión de costes
- **Tomar decisiones informadas** sobre inversiones en flota

### ¿Cómo se estructuran los costes?

Los costes se dividen en dos grandes categorías según cómo varían:

| Tipo de Coste | Varía según... | Ejemplos |
|---------------|----------------|----------|
| **Por Kilómetro** | Distancia recorrida | Combustible, neumáticos, mantenimiento |
| **Por Hora** | Tiempo del servicio | Personal, seguros, amortización |

---

## ESTRUCTURA DE COSTES

El coste total del servicio se compone de:

**COSTES POR KILÓMETRO:**
- Combustible
- Mantenimiento
- Neumáticos

**COSTES POR HORA:**
- Personal
- Seguros
- Amortización
- Financiación

**COSTES GENERALES (%):**
- Administración, estructura, beneficio

---

## COSTES POR KILÓMETRO

Los costes kilométricos son aquellos que **aumentan proporcionalmente** con la distancia recorrida. Cuantos más kilómetros se recorran, mayor será el gasto.

---

### 1. Coste de Combustible por Km

#### ¿Qué es?
El coste de combustible representa el **gasto en gasóleo o gasolina** necesario para recorrer cada kilómetro. Es habitualmente el coste variable más significativo.

#### Fórmula

**Coste Combustible (€/km) = Precio/L × (Consumo/100)**

#### Parámetros

| Parámetro | ¿Qué es? | Unidad | Valor típico |
|-----------|----------|--------|--------------|
| `Precio/L` | Precio del combustible en gasolinera | €/litro | 1.30 - 1.60 € |
| `Consumo` | Litros que consume el vehículo cada 100 km | L/100km | 25 - 40 L |

#### Ejemplo práctico

> **Datos**: Precio gasóleo = 1.50 €/L, Consumo = 32 L/100km

```
Coste Combustible = 1.50 × (32 / 100) = 0.48 €/km
```

> **Interpretación**: Cada kilómetro recorrido cuesta **0.48 €** solo en combustible.

---

### 2. Coste de Mantenimiento por Km

#### ¿Qué es?
Incluye todos los gastos de **revisiones, reparaciones y mantenimiento preventivo** del vehículo (aceite, filtros, frenos, etc.), prorrateados por kilómetro.

#### Fórmula

**Coste Mantenimiento (€/km) = Gasto Anual / Km Anuales**

#### Parámetros

| Parámetro | ¿Qué es? | Unidad | Valor típico |
|-----------|----------|--------|--------------|
| `Gasto Anual` | Total gastado en mantenimiento al año | €/año | 4.000 - 10.000 € |
| `Km Anuales` | Kilómetros totales recorridos al año | km/año | 60.000 - 120.000 km |

#### Ejemplo práctico

> **Datos**: Mantenimiento anual = 6.000 €, Kilómetros anuales = 80.000 km

```
Coste Mantenimiento = 6.000 / 80.000 = 0.075 €/km
```

> **Interpretación**: Cada kilómetro tiene un coste de mantenimiento de **0.075 €** (7.5 céntimos).

---

### 3. Coste de Neumáticos por Km

#### ¿Qué es?
Representa el **desgaste de los neumáticos** por cada kilómetro recorrido. Se calcula dividiendo el coste total de un juego de neumáticos entre su duración estimada.

#### Fórmula

**Coste Neumáticos (€/km) = (Precio × Cantidad) / Vida Útil**

#### Parámetros

| Parámetro | ¿Qué es? | Unidad | Valor típico |
|-----------|----------|--------|--------------|
| `Precio` | Precio de cada neumático | € | 250 - 500 € |
| `Cantidad` | Número de neumáticos del vehículo | unidades | 6 - 8 |
| `Vida Útil` | Kilómetros que duran los neumáticos | km | 60.000 - 100.000 km |

#### Ejemplo práctico

> **Datos**: Precio = 350 €/ud, Cantidad = 6 neumáticos, Vida útil = 80.000 km

```
Coste Neumáticos = (350 × 6) / 80.000 = 2.100 / 80.000 = 0.026 €/km
```

> **Interpretación**: El desgaste de neumáticos supone **0.026 €** por kilómetro.

---

## COSTES POR HORA

Los costes horarios son aquellos que **aumentan con el tiempo** del servicio, independientemente de la distancia recorrida.

---

### 4. Coste del Conductor por Hora

#### ¿Qué es?
Es el **coste laboral completo** del conductor, incluyendo salario bruto y cotizaciones a la Seguridad Social, dividido entre las horas efectivas de trabajo.

#### Fórmula

**Coste Conductor (€/h) = Salario Anual / Horas Anuales**

#### Parámetros

| Parámetro | ¿Qué es? | Unidad | Valor típico |
|-----------|----------|--------|--------------|
| `Salario Anual` | Coste total empresa (bruto + SS) | €/año | 30.000 - 45.000 € |
| `Horas Anuales` | Horas efectivas de trabajo al año | horas/año | 1.600 - 1.900 h |

#### Ejemplo práctico

> **Datos**: Salario anual = 38.000 €, Horas anuales = 1.800 h

```
Coste Conductor = 38.000 / 1.800 = 21.11 €/hora
```

> **Interpretación**: Cada hora de servicio tiene un coste de personal de **21.11 €**.

---

### 5. Coste del Seguro por Hora

#### ¿Qué es?
Representa el coste de las **pólizas de seguro** del vehículo (responsabilidad civil, todo riesgo, ocupantes, etc.) prorrateado por hora de actividad.

#### Fórmula

**Coste Seguro (€/h) = Prima Anual / Horas Anuales**

#### Parámetros

| Parámetro | ¿Qué es? | Unidad | Valor típico |
|-----------|----------|--------|--------------|
| `Prima Anual` | Coste total de seguros al año | €/año | 3.000 - 8.000 € |
| `Horas Anuales` | Horas efectivas de trabajo al año | horas/año | 1.600 - 1.900 h |

#### Ejemplo práctico

> **Datos**: Seguro anual = 5.000 €, Horas anuales = 1.800 h

```
Coste Seguro = 5.000 / 1.800 = 2.78 €/hora
```

> **Interpretación**: Los seguros suponen **2.78 €** por cada hora de servicio.

---

### 6. Coste de Amortización por Hora

#### ¿Qué es?
La amortización representa la **pérdida de valor del vehículo** con el paso del tiempo. Es la forma de "recuperar" la inversión inicial distribuyéndola a lo largo de la vida útil.

#### Fórmula

**Coste Amortización (€/h) = Precio / (Vida Útil × Horas)**

#### Parámetros

| Parámetro | ¿Qué es? | Unidad | Valor típico |
|-----------|----------|--------|--------------|
| `Precio` | Precio de adquisición del vehículo | € | 150.000 - 400.000 € |
| `Vida Útil` | Años estimados de uso del vehículo | años | 10 - 15 años |
| `Horas` | Horas de trabajo anuales | horas/año | 1.600 - 1.900 h |

#### Ejemplo práctico

> **Datos**: Precio = 250.000 €, Vida útil = 12 años, Horas anuales = 1.800 h

```
Coste Amortización = 250.000 / (12 × 1.800) = 250.000 / 21.600 = 11.57 €/hora
```

> **Interpretación**: La amortización del vehículo representa **11.57 €** por hora.

---

### 7. Coste de Financiación por Hora

#### ¿Qué es?
Si el vehículo se compró con un **préstamo o leasing**, este coste representa los intereses pagados, prorrateados por hora de uso.

> **NOTA**: Esta fórmula utiliza interés simple y está pendiente de verificación.

#### Fórmula

**Interés Total = Precio × (TAE/100) × Plazo**

**Coste Financiación (€/h) = (Interés/Plazo) × (Vida/Horas)**

#### Parámetros

| Parámetro | ¿Qué es? | Unidad | Valor típico |
|-----------|----------|--------|--------------|
| `Precio` | Cantidad financiada | € | 100.000 - 300.000 € |
| `TAE` | Tipo de interés anual | % | 4 - 8 % |
| `Plazo` | Duración del préstamo | años | 5 - 10 años |
| `Vida` | Vida útil del vehículo | años | 10 - 15 años |
| `Horas` | Horas anuales de trabajo | horas/año | 1.600 - 1.900 h |

---

## CÁLCULO DEL COSTE TOTAL DEL SERVICIO

Una vez calculados todos los costes unitarios, se sigue este proceso para obtener el **coste total de un servicio específico**:

---

### PASO 1: Sumar los costes unitarios

**COSTE POR KM TOTAL** = Combustible + Mantenimiento + Neumáticos

**COSTE POR HORA TOTAL** = Conductor + Seguro + Amortización + Financiación

---

---

### PASO 2: Calcular los costes del servicio

**Total Km** = Km Trayecto + Km Posicionamiento

**Costes Km** = Coste/Km × Total Km

**Costes Hora** = Coste/Hora × Horas Servicio

**COSTES DIRECTOS** = Costes Km + Costes Hora

> **Km de posicionamiento**: Son los kilómetros que el vehículo recorre vacío para llegar al punto de inicio o regresar a la base.

---

### PASO 3: Aplicar costes generales

Los **costes generales** incluyen gastos de estructura (administración, alquiler, teléfono, etc.) y el margen de beneficio empresarial.

**COSTE TOTAL = Costes Directos / (1 - Costes Generales%)**

---

### EJEMPLO COMPLETO

**Datos del servicio:**
- Trayecto: 180 km con pasajeros
- Posicionamiento: 40 km (ida y vuelta vacío)
- Duración: 6 horas
- Costes generales: 12%

**Costes unitarios calculados:**
- Coste/km: 0.58 €/km
- Coste/hora: 36.50 €/hora

**Cálculo:**

1. Total kilómetros = 180 + 40 = **220 km**
2. Costes kilométricos = 0.58 × 220 = **127.60 €**
3. Costes horarios = 36.50 × 6 = **219.00 €**
4. Costes directos = 127.60 + 219.00 = **346.60 €**
5. COSTE TOTAL = 346.60 / (1 - 0.12) = **393.86 €**

> **Resultado**: El coste total del servicio es **393.86 €**

---

## RESUMEN DE FÓRMULAS

### Costes por Kilómetro

| Concepto | Fórmula | Resultado |
|----------|---------|-----------|
| Combustible | `Precio/L × (Consumo/100)` | €/km |
| Mantenimiento | `Gasto anual / Km anuales` | €/km |
| Neumáticos | `(Precio × Cantidad) / Vida útil` | €/km |

### Costes por Hora

| Concepto | Fórmula | Resultado |
|----------|---------|-----------|
| Conductor | `Salario anual / Horas anuales` | €/hora |
| Seguro | `Prima anual / Horas anuales` | €/hora |
| Amortización | `Precio / (Vida útil × Horas)` | €/hora |
| Financiación | `(Interés/Plazo) × (Vida/Horas)` | €/hora |

### Coste Total

| Concepto | Fórmula |
|----------|---------|
| Costes directos | `(Coste/km × Total km) + (Coste/hora × Horas)` |
| **COSTE TOTAL** | `Costes directos / (1 - %Generales)` |

---

<div align="center">

## CONTACTO Y SOPORTE

**Observatorio de Costes del Transporte**  
Comunidad de Madrid

---

*Este documento es parte de la Calculadora de Costes de Transporte*  
*© 2024 - Todos los derechos reservados*

</div>
