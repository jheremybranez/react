# Arquitectura final — Módulo 3

Este documento explica cómo el uso de TypeScript (genéricos, uniones
discriminadas, el tipo `never` y los tipos de utilidad) reduce la posible
carga de errores en tiempo de ejecución (runtime) frente a desarrollar el
mismo proyecto con JavaScript estándar.

## Genéricos (`<T>`)

El componente `DataTable<T>` es genérico: funciona con cualquier tipo de
dato sin perder la seguridad de tipos. Las columnas usan `clave: keyof T`,
por lo que TypeScript **solo permite claves que existen** en el tipo.

- Con JavaScript: podrías pasar una columna con una clave inexistente y el
  error solo aparecería en ejecución (celda vacía o `undefined`).
- Con TypeScript: el compilador lo detecta antes de ejecutar.

## Uniones discriminadas

`EstadoMatricula` modela estados que se excluyen entre sí (ACTIVA,
SUSPENDIDA, FINALIZADA). La propiedad `tipo` actúa como discriminante y
permite acceder solo a los campos válidos de cada estado.

- Con JavaScript: nada impediría leer `estado.asignaturas` cuando el estado
  es SUSPENDIDA, provocando `undefined` en ejecución.
- Con TypeScript: solo deja acceder a las propiedades que existen.

## El tipo `never` (análisis exhaustivo)

En `generarReporte` se usa `never` en el `default` del switch. Si se añade
un estado nuevo y se olvida manejarlo, el compilador da error, obligando a
actualizar la función.

- Con JavaScript: el estado nuevo pasaría silenciosamente sin manejar.
- Con TypeScript: el proyecto no compila hasta cubrir todos los casos.

## Tipos de utilidad (`Partial<T>`)

El estado de edición de fila usa `Partial<T>`, que hace todas las
propiedades opcionales. Es el tipo correcto porque, al editar, el usuario
puede no haber rellenado todos los campos todavía.

## Librerías externas y `@types`

Para el cálculo de fechas se usó `luxon`, instalando también sus
definiciones de tipos (`@types/luxon`). Gracias a ellas, TypeScript
entiende la firma de las funciones y detecta errores de uso en compilación.

## Conclusión

Al compilar con `npx tsc --noEmit`, el proyecto arroja **0 errores**. Todas
estas herramientas desplazan la detección de errores del tiempo de
ejecución al tiempo de desarrollo, reduciendo drásticamente los fallos que
un proyecto en JavaScript estándar solo descubriría al ejecutarse.