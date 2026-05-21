const AgroValidators = (() => {
  const allowedUnitsByProduct = {
    leche: ['litros'],
    maiz: ['kilos', 'bultos'],
    cafe: ['kilos', 'arrobas'],
    yuca: ['kilos', 'bultos'],
    huevos: ['unidades']
  };

  function isEmpty(value) {
    return value === undefined || value === null || String(value).trim() === '';
  }

  function normalizeText(value) {
    return String(value || '').trim().toLowerCase();
  }

  function validateProductionRecord(record, index, allRecords) {
    const issues = [];
    const warnings = [];

    const producto = normalizeText(record.producto);
    const unidad = normalizeText(record.unidad);
    const cantidad = Number(record.cantidad);

    if (isEmpty(record.fecha)) issues.push('Fecha vacia');
    if (isEmpty(record.producto)) issues.push('Producto vacio');
    if (isEmpty(record.responsable)) warnings.push('Responsable no asignado');

    if (isEmpty(record.cantidad)) {
      issues.push('Cantidad vacia');
    } else if (Number.isNaN(cantidad)) {
      issues.push('Cantidad no numerica');
    }

    // TODO-ESTUDIANTE-01: Detecta cantidades negativas
    if (!Number.isNaN(cantidad) && cantidad < 0) {
      issues.push('Cantidad negativa');
    }

    // TODO-ESTUDIANTE-02: Detecta cantidades en cero como advertencia
    if (!Number.isNaN(cantidad) && cantidad === 0) {
      warnings.push('Produccion en cero');
    }

    // TODO-ESTUDIANTE-03: Detecta unidades incoherentes segun el producto
    if (producto && unidad && allowedUnitsByProduct[producto]) {
      if (!allowedUnitsByProduct[producto].includes(unidad)) {
        issues.push(`Unidad incoherente: '${unidad}' no es valida para '${producto}'`);
      }
    }

    // TODO-ESTUDIANTE-04: Detecta registros duplicados (misma fecha, producto y responsable)
    const firstIndex = allRecords.findIndex(
      (r, i) =>
        i !== index &&
        normalizeText(r.fecha) === normalizeText(record.fecha) &&
        normalizeText(r.producto) === normalizeText(record.producto) &&
        normalizeText(r.responsable) === normalizeText(record.responsable)
    );
    if (firstIndex !== -1) {
      warnings.push('Registro duplicado (misma fecha, producto y responsable)');
    }

    return buildValidationResult(issues, warnings);
  }

  function validateInventoryItem(item) {
    const issues = [];
    const warnings = [];

    if (isEmpty(item.producto)) issues.push('Producto de inventario vacio');
    if (isEmpty(item.categoria)) warnings.push('Categoria no definida');

    // TODO-ESTUDIANTE-05: Valida cantidad del inventario
    if (isEmpty(item.cantidad)) {
      issues.push('Cantidad de inventario vacia');
    } else if (Number.isNaN(Number(item.cantidad))) {
      issues.push('Cantidad de inventario no numerica');
    } else if (Number(item.cantidad) < 0) {
      issues.push('Cantidad de inventario negativa');
    } else if (Number(item.cantidad) === 0) {
      warnings.push('Stock en cero');
    }

    // TODO-ESTUDIANTE-06: Valida que el estado sea un valor reconocido
    const allowedStates = ['disponible', 'bajo', 'agotado', 'revisar'];
    if (!isEmpty(item.estado) && !allowedStates.includes(normalizeText(item.estado))) {
      issues.push(`Estado no reconocido: '${item.estado}'`);
    } else if (isEmpty(item.estado)) {
      warnings.push('Estado no definido');
    }

    return buildValidationResult(issues, warnings);
  }

  function buildValidationResult(issues, warnings) {
    if (issues.length > 0) {
      return { status: 'error', label: 'Error', issues, warnings };
    }

    if (warnings.length > 0) {
      return { status: 'warning', label: 'Advertencia', issues, warnings };
    }

    return { status: 'ok', label: 'Valido', issues, warnings };
  }

  return {
    validateProductionRecord,
    validateInventoryItem,
    isEmpty,
    normalizeText
  };
})();
