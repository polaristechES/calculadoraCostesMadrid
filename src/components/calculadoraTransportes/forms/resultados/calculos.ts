// ============================================================
// Fórmulas de cálculo de costes - Calculadora de Transportes
// Actualizado JUL_26 según Estudios Internos AETRAM (COVIMAD Julio 2026)
// ============================================================

// --------- Costes por Km ---------

function costeCombustibleKm(precioPorLitro: number, consumoMedio: number) {
    return precioPorLitro * (consumoMedio / 100)
}

function costeMantenimientoKm(costeAnualMantenimiento: number, kmRecorridos: number) {
    return costeAnualMantenimiento / kmRecorridos
}

function costeNeumaticosKm(costeCadaNeumatico: number, numeroNeumaticos: number, vidaUtil: number) {
    return (costeCadaNeumatico * numeroNeumaticos) / vidaUtil
}

// NUEVO (JUL_26): coste de la disolución de urea/AdBlue, prorrateado por km
function costeUreaKm(costeUreaAnual: number, kmRecorridos: number) {
    if (!kmRecorridos) return 0
    return costeUreaAnual / kmRecorridos
}

// --------- Costes por Hora ---------

function costeConductorHora(salarioAnualConductor: number, horasAnualesConductor: number) {
    return salarioAnualConductor / horasAnualesConductor
}

function costeSeguroHora(costeAnualSeguro: number, horasAnualesConductor: number) {
    return costeAnualSeguro / horasAnualesConductor
}

// ACTUALIZADO (JUL_26): ahora se descuenta el valor residual del vehículo antes de amortizar
function costeAmortizacionHora(costeAdquisicion: number, valorResidualPorc: number, vidaUtil: number, horasAnualesConductor: number) {
    const baseAmortizable = costeAdquisicion * (1 - valorResidualPorc / 100)
    return baseAmortizable / (vidaUtil * horasAnualesConductor)
}

// NUEVO (JUL_26): coste fiscal (impuestos de circulación, etc.), prorrateado por hora
function costeFiscalHora(costesFiscalesAnuales: number, horasAnualesConductor: number) {
    return costesFiscalesAnuales / horasAnualesConductor
}

// ACTUALIZADO (JUL_26): fórmula de financiación reconstruida a partir de los datos reales
// de AETRAM (COVIMAD Julio 2026), sistema de amortización francés (cuota constante) sobre
// el importe financiado (precio menos valor residual), usando el interés medio repartido
// entre el doble del plazo de financiación.
//
// IMPORTANTE: esta fórmula es una APROXIMACIÓN (ajuste ~99.7-99.8% sobre los datos reales
// de AETRAM para las 4 categorías estándar). Para esas 4 categorías, cuando el usuario no
// modifica los datos de fábrica del vehículo, se usa el valor exacto publicado por AETRAM
// (ver "financiacionAnualExacta" en resultadosPorServicio/resultadosUnitarios). Esta función
// solo se usa cuando el usuario introduce datos de vehículo personalizados.
function costeFinanciacionHora(costeAdquisicion: number, valorResidualPorc: number, TAE: number, plazoAnios: number, horasAnualesConductor: number) {
    const importeFinanciado = costeAdquisicion * (1 - valorResidualPorc / 100)
    const r = TAE / 100

    // Préstamo con interés 0%: no hay coste de financiación
    if (r === 0 || plazoAnios <= 0) return 0

    const cuotaAnual = importeFinanciado * r / (1 - Math.pow(1 + r, -plazoAnios))
    const interesTotal = (cuotaAnual * plazoAnios) - importeFinanciado
    const financiacionAnual = interesTotal / (2 * plazoAnios)

    return financiacionAnual / horasAnualesConductor
}

// NUEVO (JUL_26): reparto de los costes indirectos (% costes generales) íntegramente
// sobre el coste por hora (no se reparten proporcionalmente entre horas y km, y no hay
// división final sobre el coste total, como se hacía antes de JUL_26).
function costesIndirectosHora(costeHoraDirectoUnitario: number, costeKmDirectoUnitario: number, kmAnuales: number, horasAnuales: number, porcCostesGenerales: number) {
    if (!horasAnuales) return 0
    const costesDirectosAnuales = (costeHoraDirectoUnitario * horasAnuales) + (costeKmDirectoUnitario * kmAnuales)
    const indirectosAnuales = costesDirectosAnuales * (porcCostesGenerales / 100)
    return indirectosAnuales / horasAnuales
}

// --------- Toma y deje (AETRAM) ---------
// Cantidad fija que AETRAM aplica en todo servicio, en sustitución de nuestro antiguo
// "Km de posicionamiento" introducido manualmente. Fuente: COVIMAD Julio 2026.
const TOMA_Y_DEJE_HORAS = 1.5
const TOMA_Y_DEJE_KM = 30

// --------- Cálculo del coste total de un servicio ---------
// Fórmula JUL_26 (AETRAM):
// COSTE TOTAL = (Coste/hora total × (Horas servicio + 1,5)) + (Coste/km total × (Km servicio + 30))
// donde Coste/hora total YA incluye los costes indirectos, y Coste/km total NO lleva indirectos.
// Ya no existe la división final "/(1 - %Generales)" de la fórmula anterior a JUL_26.
function costesPorServicio(
    costeUnitarioCombustible: number,
    costeUnitarioMantenimiento: number,
    costeUnitarioNeumaticos: number,
    costeUnitarioUrea: number,
    costeUnitarioConductor: number,
    costeUnitarioSeguro: number,
    costeUnitarioAmortizacion: number,
    costeUnitarioFinanciacion: number,
    costeUnitarioFiscal: number,
    costeUnitarioIndirectosHora: number,
    kmsTrayecto: number,
    horasServicio: number
) {
    const kmsServicioTotal = kmsTrayecto + TOMA_Y_DEJE_KM
    const horasServicioTotal = horasServicio + TOMA_Y_DEJE_HORAS

    const costeTotalCombustible = costeUnitarioCombustible * kmsServicioTotal
    const costeTotalMantenimiento = costeUnitarioMantenimiento * kmsServicioTotal
    const costeTotalNeumaticos = costeUnitarioNeumaticos * kmsServicioTotal
    const costeTotalUrea = costeUnitarioUrea * kmsServicioTotal

    const costeTotalConductor = costeUnitarioConductor * horasServicioTotal
    const costeTotalSeguro = costeUnitarioSeguro * horasServicioTotal
    const costeTotalAmortizacion = costeUnitarioAmortizacion * horasServicioTotal
    const costeTotalFinanciacion = costeUnitarioFinanciacion * horasServicioTotal
    const costeTotalFiscal = costeUnitarioFiscal * horasServicioTotal
    const costeTotalIndirectos = costeUnitarioIndirectosHora * horasServicioTotal

    const costeTotalKm = costeTotalCombustible + costeTotalMantenimiento + costeTotalNeumaticos + costeTotalUrea
    const costeTotalHora = costeTotalConductor + costeTotalSeguro + costeTotalAmortizacion + costeTotalFinanciacion + costeTotalFiscal + costeTotalIndirectos

    const costeTotal = costeTotalKm + costeTotalHora

    return {
        costeTotalCombustible,
        costeTotalMantenimiento,
        costeTotalNeumaticos,
        costeTotalUrea,
        costeTotalConductor,
        costeTotalSeguro,
        costeTotalAmortizacion,
        costeTotalFinanciacion,
        costeTotalFiscal,
        costeTotalIndirectos,
        kmsServicioTotal,
        horasServicioTotal,
        costeTotalServicio: costeTotal
    }
}

export {
    costeCombustibleKm,
    costeMantenimientoKm,
    costeNeumaticosKm,
    costeUreaKm,
    costeConductorHora,
    costeSeguroHora,
    costeAmortizacionHora,
    costeFiscalHora,
    costeFinanciacionHora,
    costesIndirectosHora,
    costesPorServicio,
    TOMA_Y_DEJE_HORAS,
    TOMA_Y_DEJE_KM
}
