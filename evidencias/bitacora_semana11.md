# Bitacora Semana 11 - Manejo de archivos y datos simples

## Nombre del estudiante

Alejandro Velasquez Machado

## 1. Preparacion del entorno

| Accion | Resultado obtenido | Captura o evidencia |
|---|---|---|
| Abri la carpeta en VS Code | Carpeta abierta correctamente con toda la estructura del proyecto | ![Captura 1](capturas/captura1.png) |
| Ejecute `node -v` y `npm -v` | Node.js y npm disponibles en el sistema | ![Captura 2](capturas/captura2.png) |
| Ejecute `npm install` | Se instalaron 73 paquetes correctamente | ![Captura 3](capturas/captura3.png) |
| Ejecute `npm run setup:libs` | Todas las librerias copiadas a vendor/ correctamente | ![Captura 4](capturas/captura4.png) |
| Ejecute `npm run start` | Servidor iniciado en http://localhost:5500 | ![Captura 5](capturas/captura5.png) |

## 2. Revision de librerias

| Libreria | ¿Cargo correctamente? | Evidencia o error encontrado |
|---|---|---|
| PapaParse | Si | ![Captura 6](capturas/captura6.png) |
| Chart.js | Si | ![Captura 6](capturas/captura6.png) |
| SweetAlert2 | Si | ![Captura 6](capturas/captura6.png) |
| Font Awesome | Si | ![Captura 6](capturas/captura6.png) |
| jsPDF | Si | ![Captura 6](capturas/captura6.png) |

## 3. Revision del archivo CSV

Archivo revisado: `data/produccion_base.csv`

| Registro | Problema encontrado | Tipo de problema | Correccion propuesta |
|---|---|---|---|
| Fila 3 (cafe, 2026-05-13) | Cantidad -5 | Cantidad negativa | Cambiar a valor positivo real o eliminar el registro |
| Fila 4 (yuca, 2026-05-14) | Cantidad vacia | Campo obligatorio vacio | Ingresar la cantidad real de produccion |
| Fila 5 (leche, 2026-05-15) | Cantidad "abc" | Cantidad no numerica | Reemplazar con el valor numerico correcto |
| Fila 6 (leche, 2026-05-15) | Unidad "kilos" para leche | Unidad incoherente | Cambiar unidad a "litros" |
| Fila 7 y 8 (huevos, 2026-05-16) | Mismo registro repetido dos veces | Duplicado | Eliminar uno de los dos registros |
| Fila 7 y 8 (huevos, 2026-05-16) | Cantidad 0 sin responsable | Produccion en cero + responsable vacio | Asignar responsable y verificar si hubo produccion |

## 4. Revision del archivo JSON

Archivo revisado: `data/inventario_base.json`

| Item | Problema encontrado | Tipo de problema | Correccion propuesta |
|---|---|---|---|
| id 2 (Vacunas) | Cantidad -3 | Cantidad negativa | Corregir a valor positivo; revisar si hubo devolucion |
| id 3 (Abono organico) | Cantidad 0 | Stock en cero | Verificar si el estado "agotado" es correcto; reponer si es necesario |
| id 4 | Producto vacio | Campo obligatorio vacio | Asignar nombre al producto |
| id 4 | Cantidad "cinco" | Cantidad no numerica | Reemplazar con el numero 5 |
| id 5 (Semilla de maiz) | Estado "pendiente" | Estado no reconocido | Cambiar a uno de: disponible, bajo, agotado, revisar |

## 5. Modificaciones realizadas en codigo

| Archivo | TODO o seccion modificada | Cambio realizado | Resultado obtenido |
|---|---|---|---|
| js/validators.js | TODO-ESTUDIANTE-01 | Validacion de cantidad negativa: si cantidad < 0 agrega issue 'Cantidad negativa' | Detecta correctamente filas con valores negativos |
| js/validators.js | TODO-ESTUDIANTE-02 | Validacion de cantidad cero: si cantidad === 0 agrega warning 'Produccion en cero' | Muestra advertencia para registros con produccion nula |
| js/validators.js | TODO-ESTUDIANTE-03 | Validacion de unidades usando allowedUnitsByProduct: verifica que la unidad sea valida para el producto | Detecta "kilos" en leche como unidad incoherente |
| js/validators.js | TODO-ESTUDIANTE-04 | Deteccion de duplicados: busca registros con misma fecha, producto y responsable usando findIndex | Marca los registros duplicados de huevos del 2026-05-16 |
| js/validators.js | TODO-ESTUDIANTE-05 | Validacion de cantidad en inventario: verifica existencia, tipo numerico, negativos y cero | Detecta cantidad negativa en Vacunas y "cinco" en id 4 |
| js/validators.js | TODO-ESTUDIANTE-06 | Validacion de estado: verifica que sea uno de disponible, bajo, agotado, revisar | Detecta estado "pendiente" en Semilla de maiz como no reconocido |
| js/reports.js | TODO-ESTUDIANTE-07 | Conclusion tecnica automatica segun porcentaje de integridad | El reporte incluye un parrafo de conclusion con recomendaciones |
| js/reports.js | TODO-ESTUDIANTE-08 | Implementacion completa de exportacion PDF con jsPDF: crea documento A4, agrega titulo, divide el contenido en lineas y agrega paginas si es necesario | El boton "Exportar PDF" genera y descarga el archivo correctamente |

## 6. Conclusiones

El manejo correcto de archivos y la integridad de la informacion son fundamentales en cualquier sistema de gestion de datos rurales o agricolas. Durante esta practica se evidencio que los datos pueden contener multiples tipos de errores: campos vacios, valores negativos, tipos de datos incorrectos, unidades incoherentes y registros duplicados. Cada uno de estos problemas puede generar decisiones erroneas si no se detectan a tiempo.

La separacion de responsabilidades en el codigo (validadores, servicios de datos, reportes, almacenamiento e interfaz) facilita el mantenimiento y la deteccion de errores. El uso de librerias especializadas como PapaParse para CSV, Chart.js para visualizacion y jsPDF para exportacion demuestra que no es necesario reinventar soluciones cuando existen herramientas probadas.

La organizacion de carpetas del proyecto (data/, js/, css/, vendor/, evidencias/) permite que cualquier persona pueda entender rapidamente donde esta cada componente. Esto es especialmente importante en equipos de trabajo o cuando el proyecto crece con el tiempo.

En conclusion, validar los datos antes de procesarlos no es opcional: es una practica profesional que protege la calidad de la informacion y la confiabilidad del sistema.
