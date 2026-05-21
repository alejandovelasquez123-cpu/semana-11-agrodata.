const AgroReports = (() => {
  function buildReport(state) {
    const stats = state.stats || { total: 0, ok: 0, warning: 0, error: 0, integrity: 0 };
    const lines = [];
    lines.push('REPORTE DE INTEGRIDAD DE DATOS');
    lines.push('=================================');
    lines.push(`Fecha de generacion: ${new Date().toLocaleString()}`);
    lines.push('');
    lines.push(`Total de registros: ${stats.total}`);
    lines.push(`Registros validos: ${stats.ok}`);
    lines.push(`Advertencias: ${stats.warning}`);
    lines.push(`Errores: ${stats.error}`);
    lines.push(`Porcentaje de integridad: ${stats.integrity}%`);
    lines.push('');
    lines.push('Hallazgos principales:');

    const findings = state.findings || [];
    if (findings.length === 0) {
      lines.push('- No hay hallazgos registrados.');
    } else {
      findings.slice(0, 30).forEach((finding) => {
        lines.push(`- [${finding.status.toUpperCase()}] ${finding.source} fila ${finding.row}: ${finding.message}`);
      });
    }

    lines.push('');
    const errorRate = stats.total > 0 ? Math.round((stats.error / stats.total) * 100) : 0;
    lines.push('Conclusion tecnica:');
    if (stats.integrity >= 80) {
      lines.push(`Los datos presentan un nivel de integridad aceptable (${stats.integrity}%). Se recomienda corregir los ${stats.error} errores y ${stats.warning} advertencias detectados para alcanzar el 100%.`);
    } else {
      lines.push(`Los datos presentan problemas criticos de integridad (${stats.integrity}%). El ${errorRate}% de los registros contienen errores que deben corregirse antes de usar esta informacion en decisiones operativas.`);
    }
    lines.push('Se recomienda revisar los campos vacios, cantidades negativas y unidades incoherentes identificados en este reporte.');
    return lines.join('\n');
  }

  function downloadTextReport(content, filename = 'reporte_integridad.txt') {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  }

  function downloadPdfReport(content, filename = 'reporte_integridad.pdf') {
    if (!window.jspdf || !window.jspdf.jsPDF) {
      alert('jsPDF no esta disponible. Verifica que vendor/jspdf.umd.min.js este cargado.');
      return;
    }
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const margin = 15;
    const pageWidth = doc.internal.pageSize.getWidth() - margin * 2;
    const lineHeight = 7;
    let y = margin;

    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('REPORTE DE INTEGRIDAD DE DATOS - AGRODATA', margin, y);
    y += lineHeight + 3;

    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    const lines = content.split('\n');
    for (const line of lines) {
      const wrapped = doc.splitTextToSize(line, pageWidth);
      for (const wline of wrapped) {
        if (y > 280) {
          doc.addPage();
          y = margin;
        }
        doc.text(wline, margin, y);
        y += lineHeight;
      }
    }

    doc.save(filename);
  }

  return { buildReport, downloadTextReport, downloadPdfReport };
})();
