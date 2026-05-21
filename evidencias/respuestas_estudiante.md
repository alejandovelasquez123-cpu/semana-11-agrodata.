# Respuestas del estudiante

## 1. ¿Que funcion cumple cada libreria usada?

PapaParse: Convierte texto en formato CSV a objetos JavaScript. Permite leer archivos de datos tabulares (como hojas de calculo exportadas) directamente en el navegador sin necesidad de un servidor.

Chart.js: Genera graficos interactivos en el navegador usando el elemento canvas de HTML. En este proyecto se usa para mostrar el grafico de dona con la distribucion de registros validos, advertencias y errores.

SweetAlert2: Reemplaza los alert() y confirm() nativos del navegador con ventanas emergentes visualmente atractivas y personalizables. Mejora la experiencia del usuario al mostrar notificaciones de exito, error o advertencia.

Font Awesome: Proporciona una biblioteca de iconos vectoriales que se insertan como clases CSS en elementos HTML. Permite agregar iconos visuales sin necesidad de imagenes, lo que mejora la interfaz y la legibilidad.

jsPDF: Genera archivos PDF directamente en el navegador usando JavaScript. Permite crear documentos con texto, tablas e imagenes y descargarlos sin necesidad de un servidor.

## 2. ¿Que diferencia hay entre CSV y JSON?

CSV (Comma-Separated Values) es un formato de texto plano donde los datos se organizan en filas y columnas separadas por comas. Es simple, liviano y compatible con hojas de calculo, pero solo puede representar datos tabulares planos sin jerarquia.

JSON (JavaScript Object Notation) es un formato estructurado que puede representar datos con jerarquia, listas anidadas y objetos complejos. Es mas expresivo que CSV y es el formato estandar para intercambio de datos en APIs web. Sin embargo, es mas verboso y menos intuitivo para datos puramente tabulares.

En este proyecto, el CSV se usa para registros de produccion (datos tabulares simples) y el JSON para el inventario (datos con mas atributos por item).

## 3. ¿Que significa integridad de informacion?

Integridad de informacion significa que los datos son completos, correctos, consistentes y confiables. Un dato tiene integridad cuando cumple con las reglas del negocio: los campos obligatorios estan llenos, los valores numericos son realmente numeros, los rangos son logicos (no hay cantidades negativas de produccion), las unidades corresponden al producto y no hay registros duplicados que distorsionen los totales.

La integridad no solo es un requisito tecnico: es una condicion para que las decisiones basadas en esos datos sean validas. Datos sin integridad generan reportes incorrectos y decisiones erroneas.

## 4. Menciona tres errores encontrados en los datos

1. Cantidad negativa en produccion_base.csv fila 3: el registro de cafe del 2026-05-13 tiene cantidad -5, lo cual es imposible en un registro de produccion real.

2. Cantidad no numerica en produccion_base.csv fila 5: el registro de leche del 2026-05-15 tiene cantidad "abc", que no puede procesarse matematicamente ni incluirse en calculos de totales.

3. Estado no reconocido en inventario_base.json id 5: la Semilla de maiz tiene estado "pendiente", que no es un valor valido segun las reglas del sistema (solo se aceptan: disponible, bajo, agotado, revisar).

## 5. ¿Que validacion agregaste en JavaScript y por que?

Se completaron seis validaciones en js/validators.js:

- Cantidad negativa (TODO-01): porque una produccion no puede ser menor que cero; indica un error de captura o un dato corrupto.
- Produccion en cero (TODO-02): se trata como advertencia porque puede ser valido (dia sin produccion) pero merece revision.
- Unidades incoherentes (TODO-03): porque mezclar unidades (litros vs kilos para leche) hace imposible sumar o comparar datos entre periodos.
- Duplicados (TODO-04): porque registros repetidos inflan artificialmente los totales de produccion.
- Validacion de cantidad en inventario (TODO-05): porque el inventario necesita las mismas garantias que la produccion: valores numericos, no negativos.
- Validacion de estado (TODO-06): porque un estado desconocido impide clasificar correctamente el inventario y puede ocultar problemas reales.

## 6. ¿Por que no es recomendable guardar datos sin revisarlos?

Guardar datos sin revisarlos genera lo que se conoce como "basura dentro, basura fuera" (garbage in, garbage out). Si se almacenan datos incorrectos, todos los calculos, reportes y decisiones basadas en ellos seran incorrectos. En un contexto agricola, esto puede significar sobreestimar la produccion, hacer pedidos de insumos incorrectos o no detectar problemas reales en el campo.

Ademas, corregir datos despues de que ya fueron guardados y usados es mucho mas costoso que validarlos al momento de ingreso. La validacion temprana es una inversion en calidad que ahorra tiempo y errores futuros.

## 7. ¿Como ayuda la organizacion de carpetas a mantener un proyecto?

Una estructura de carpetas clara separa las responsabilidades: el codigo va en js/, los estilos en css/, los datos en data/, las librerias externas en vendor/ y las evidencias en evidencias/. Esto permite que cualquier persona que llegue al proyecto entienda rapidamente donde esta cada componente sin necesidad de leer todo el codigo.

Tambien facilita el mantenimiento: si hay un error en los datos, se busca en data/; si hay un error visual, se busca en css/; si hay un error de logica, se busca en js/. La organizacion reduce el tiempo de depuracion y hace el proyecto mas escalable cuando crece en complejidad.
