---
nivel: 4
tags:
- pb/tarea
estado: Pendiente
etapa: Piloto
rol: Backend
depende:
- T08
- T14
---

# Resolver pedidos simultáneos

[[T00 - Ruta de trabajo|Ejecución]] / [[P4 - Tiempo, firmas y concurrencia|Tiempo, firmas y concurrencia]] / **T11** · Piloto

Prueba de piloto. Evitar que dos solicitudes contra la misma salida generen recargas incompatibles.

**Responsable sugerido** · Backend

**Depende de** · [[T08 - Aplicar el cupo semanal|Aplicar el cupo semanal]] · [[T14 - Conectar la liberación con la recarga|Conectar la liberación con la recarga]]

## Procedimiento

Usar una partida empresarial nueva con tope 1.000 y acumulado cero. Crear en sesiones sincronizadas dos solicitudes distintas de 600 sobre la misma `sourceRef`. Tras la primera confirmación, releer la entrada vigente y volver a evaluar la otra. Nunca reutilizar una firma de un cuerpo anterior.

## Criterios de aceptación

- [ ] Solo una operación se confirma y genera una orden. La otra queda obsoleta y excede el cupo actualizado de 400.
- [ ] La actividad empresarial mantiene intactos los saldos y las referencias personales.

## Prueba de aceptación

Contar órdenes, recargas y salidas confirmadas por cada referencia. La sesión que perdió debe mostrar el cambio de cupo antes de permitir una nueva solicitud. Repetir la confirmación ganadora para verificar también unicidad por salida de pago.

**Variante Personal para T27.** En un caso separado, abrir dos sesiones de la titular con 60 iniciales. Ambas piden 35 sobre la misma entrada. Solo una se confirma y deja 25 de saldo y de cupo. La otra requiere una nueva solicitud. Repetir la confirmación ganadora conserva una sola orden. Esta prueba verifica concurrencia y aislamiento. El control que aísla el límite por sí solo es T08.

## Evidencia a guardar

Cronología por sesión, referencia ganadora y única acreditación.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T27 - Revisar permisos y contratos|Revisar permisos y contratos]]
