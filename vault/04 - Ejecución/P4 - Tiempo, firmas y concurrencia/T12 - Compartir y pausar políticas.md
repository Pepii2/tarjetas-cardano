---
nivel: 4
tags:
- pb/tarea
estado: Pendiente
etapa: Piloto
rol: Contratos
depende:
- T08
- T10
---

# Compartir y pausar políticas

[[T00 - Ruta de trabajo|Ejecución]] / [[P4 - Tiempo, firmas y concurrencia|Tiempo, firmas y concurrencia]] / **T12** · Piloto

Prueba de piloto. Pausar las nuevas liberaciones de dos partidas de la misma agencia sin afectar a Personal ni bloquear el rescate.

**Responsable sugerido** · Contratos

**Depende de** · [[T08 - Aplicar el cupo semanal|Aplicar el cupo semanal]] · [[T10 - Recuperar fondos al vencer|Recuperar fondos al vencer]]

## Procedimiento

Crear una segunda partida empresarial solo para este ejercicio. Proteger la configuración de la empresa con identidad verificable y gobernanza autorizada. Preparar dos solicitudes y cambiar la versión de política. Las órdenes ya confirmadas se concilian bajo su versión original.

## Criterios de aceptación

- [ ] La pausa se aplica a las dos partidas de la agencia. Se rechazan la versión sustituida y una copia sin identidad válida.
- [ ] La partida personal sigue bajo sus propias reglas. Al vencer, el rescate de la empresa conserva las garantías acordadas.

## Prueba de aceptación

Evaluar ambas solicitudes anteriores a la pausa y una nueva operación de Personal. Esperar dos rechazos empresariales y una autorización personal válida. Ensayar además el rescate vencido con la pausa vigente.

**Variante Personal para T27.** En otro escenario, pausar solo la partida personal. Rechazar una orden personal aún sin ejecutar y conservar el rescate autorizado al vencer. La agencia debe poder operar con su propia política. Para evaluar Personal basta probar el alcance de su pausa, el aislamiento y la recuperación. La política compartida de dos campañas pertenece a la prueba empresarial.

## Evidencia a guardar

Versiones, referencias de las tres partidas, firma exigida y resultado de cada operación.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T20 - Ensayar indisponibilidad y salida|Ensayar indisponibilidad y salida]] · [[T25 - Limitar la exposición de un agente|Limitar la exposición de un agente]] · [[T27 - Revisar permisos y contratos|Revisar permisos y contratos]]
