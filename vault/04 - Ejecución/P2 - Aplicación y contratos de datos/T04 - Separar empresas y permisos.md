---
nivel: 4
tags:
- pb/tarea
estado: Pendiente
etapa: Demo
rol: Backend
depende: []
---

# Separar empresas y permisos

[[T00 - Ruta de trabajo|Ejecución]] / [[P2 - Aplicación y contratos de datos|Aplicación y contratos de datos]] / **T04** · Demo

Mostrar a cada usuario únicamente las partidas de su organización.

**Responsable sugerido** · Backend

**Depende de** · Se puede iniciar en paralelo.

## Procedimiento

Crear empresas ficticias A y B con partidas de nombres iguales. Asignar un solicitante y dos aprobadores a A. Resolver membresías en servidor y aplicar el alcance a consultas, firmas y exportaciones.

## Criterios de aceptación

- [ ] El solicitante de A puede pedir fondos de su partida.
- [ ] Una referencia de B no produce lectura, firma ni orden desde A.

## Prueba de aceptación

Abrir con sesión A el enlace interno de una partida de B. La aplicación debe negar la operación sin revelar su saldo. Revisar que no se creó una orden.

## Evidencia a guardar

Matriz rol por acción y resultado de ambas organizaciones.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T09 - Solicitar dos firmas|Solicitar dos firmas]] · [[T13 - Emitir una tarjeta en sandbox|Emitir una tarjeta en sandbox]]
