---
nivel: 4
tags:
- pb/tarea
estado: Pendiente
etapa: Demo ampliada
rol: Integración
depende:
- T14
---

# Recuperar una respuesta incierta

[[T00 - Ruta de trabajo|Ejecución]] / [[P5 - Liquidación y tarjetas IziPay|Liquidación y tarjetas IziPay]] / **T15** · Demo ampliada

Ampliación posterior a las 12 horas. Recuperar el resultado de una orden incierta sin duplicar la recarga.

**Responsable sugerido** · Integración

**Depende de** · [[T14 - Conectar la liberación con la recarga|Conectar la liberación con la recarga]]

## Procedimiento

Simular pérdida de la respuesta del emisor justo después de enviar la recarga de Empresas. Conservar la clave de negocio y marcar `REVIEW`. Consultar por `topupId` si existe, contrastar con el historial y derivar a Operaciones si no alcanza. Separar ese importe del saldo acreditado.

## Criterios de aceptación

- [ ] La orden incierta conserva referencia, monto y tarjeta. No se crea otra aunque venza la ventana de idempotencia del proveedor.
- [ ] Si llega una acreditación tardía, se registra una sola vez. Personal conserva su estado anterior.

## Prueba de aceptación

Con un reloj de prueba, avanzar once minutos y reiniciar el proceso. Esperar cero reenvíos. Inyectar dos veces el mismo resultado tardío y verificar una única acreditación. Repetir sin identificador y sin evidencia suficiente, dejando la orden en revisión.

**Variante Personal para T20.** Simular el mismo corte tras liberar 20. Mostrar 40 de remanente, 40 de cupo y 20 en tránsito. Mantener el neto sin confirmar hasta que llegue el comprobante. Al recibirlo dos veces quedan 19 acreditados y 1 de cargo en el ejemplo local. Empresas conserva su posición.

## Evidencia a guardar

Historial de estados con hora, conteo de envíos, comprobantes y responsable de la resolución.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T20 - Ensayar indisponibilidad y salida|Ensayar indisponibilidad y salida]]
