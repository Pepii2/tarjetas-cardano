---
nivel: 4
tags:
- pb/tarea
estado: Pendiente
etapa: Piloto
rol: Operaciones
depende:
- T10
- T12
- T15
- T18
---

# Ensayar indisponibilidad y salida

[[T00 - Ruta de trabajo|Ejecución]] / [[P7 - Control de acceso y continuidad|Control de acceso y continuidad]] / **T20** · Piloto

Cerrar una campaña con el servicio interrumpido y operaciones pendientes.

**Responsable sugerido** · Operaciones

**Depende de** · [[T10 - Recuperar fondos al vencer|Recuperar fondos al vencer]] · [[T12 - Compartir y pausar políticas|Compartir y pausar políticas]] · [[T15 - Recuperar una respuesta incierta|Recuperar una respuesta incierta]] · [[T18 - Procesar reintegros y reversas|Procesar reintegros y reversas]]

## Procedimiento

Reunir saldo bajo contrato, órdenes en vuelo y saldo del programa. Frenar nuevas liberaciones, preservar el rescate y definir un responsable por diferencia. Preparar instrucciones de contacto y plazos acordados.

## Criterios de aceptación

- [ ] La empresa reconstruye su posición sin acceso al panel.
- [ ] Se identifica con precisión qué fondos requieren intervención del emisor.

## Prueba de aceptación

Simular una caída después de la recarga y antes del webhook. Restaurar, conciliar una vez y verificar que la salida de emergencia no intente recuperar el mismo capital.

## Evidencia a guardar

Acta de continuidad con saldos por estado y excepciones.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T27 - Revisar permisos y contratos|Revisar permisos y contratos]]
