---
nivel: 4
tags:
- pb/tarea
estado: Pendiente
etapa: Demo
rol: Contratos
depende:
- T05
---

# Distribuir la tesorería de prueba

[[T00 - Ruta de trabajo|Ejecución]] / [[P3 - Validador de presupuestos en Aiken|Validador de presupuestos en Aiken]] / **T06** · Demo

Preparar dos partidas aisladas con el mismo validador para una persona y una agencia. Cada una tiene origen, firmante y destino propios.

**Responsable sugerido** · Contratos

**Depende de** · [[T05 - Conectar wallets de prueba|Conectar wallets de prueba]]

## Procedimiento

Ingeniería A crea los casos de [[P2 - Aplicación y contratos de datos|P2]]. Personal comienza con 60 y máximo mensual 60. Empresas comienza con 5.000 y máximo semanal 1.000. Fijar ventanas vigentes, acumulados en cero y datos ficticios. Usar asignaciones independientes. Si falta Preprod, construir contextos locales separados desde el inicio.

## Criterios de aceptación

- [ ] Cada partida identifica activo, saldo, firmante, ventana y máximo. La referencia de una no se admite como la otra.
- [ ] En Preprod registrar las dos referencias iniciales y financiar el ADA técnico aparte. En local usar identificadores sintéticos sin presentarlos como confirmaciones.

## Prueba de aceptación

Leer por separado cada partida desde el indexador si hay red o inspeccionar ambos contextos del evaluador local. Contrastar con la tabla de P2 y entregar a T07 las dos entradas. Nadie suma los saldos como una tesorería común.

## Evidencia a guardar

Dos registros de asignación con modo de prueba, referencias, unidades y ventanas. Mantener datos personales fuera del datum.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T07 - Liberar 300 y proteger el remanente|Liberar 300 y proteger el remanente]] · [[T09 - Solicitar dos firmas|Solicitar dos firmas]]
