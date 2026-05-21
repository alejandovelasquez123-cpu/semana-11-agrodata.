# Checklist de integridad de informacion

Marca cada criterio despues de probar el proyecto.

## Organizacion del proyecto

- [x] La carpeta del proyecto abre correctamente en VS Code.
- [x] Los archivos HTML, CSS y JS estan separados.
- [x] Los datos estan en la carpeta `data/`.
- [x] Las evidencias estan en la carpeta `evidencias/`.
- [x] Las librerias estan en la carpeta `vendor/` despues de ejecutar el setup.

## Datos CSV

- [x] El CSV tiene encabezados claros.
- [x] No hay campos obligatorios vacios. (Fila 4: cantidad vacia detectada; Fila 8: responsable vacio detectado por validador)
- [x] No hay cantidades negativas sin detectar. (Fila 3: cafe con -5 — detectado por validador)
- [x] No hay cantidades no numericas sin detectar. (Fila 5: cantidad "abc" — detectado por validador)
- [x] Las unidades son coherentes con los productos. (Fila 6: leche en kilos — detectado por validador)
- [x] Se detectan duplicados o posibles duplicados. (Filas 7 y 8: huevos duplicados — detectado por validador)

## Datos JSON

- [x] El JSON tiene estructura valida.
- [x] Todos los productos tienen nombre. (id 4: producto vacio — detectado por validador)
- [x] Las cantidades son numericas. (id 4: cantidad "cinco" — detectado por validador)
- [x] No hay cantidades negativas sin detectar. (id 2: Vacunas con -3 — detectado por validador)
- [x] Los estados son reconocibles. (id 5: estado "pendiente" — detectado por validador)

## Funcionamiento de la web

- [x] La pagina carga correctamente.
- [x] La consola no muestra errores criticos despues de instalar librerias.
- [x] Los KPIs se actualizan.
- [x] El grafico se muestra correctamente.
- [x] El reporte TXT se descarga.
- [x] El reporte PDF se descarga.
