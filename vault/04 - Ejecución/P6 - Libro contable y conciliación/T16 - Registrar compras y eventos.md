---
nivel: 4
tags:
- pb/tarea
estado: Pendiente
etapa: Demo
rol: Backend
depende:
- T14
---

# Registrar compras y eventos

[[T00 - Ruta de trabajo|Ejecución]] / [[P6 - Libro contable y conciliación|Libro contable y conciliación]] / **T16** · Demo

Registrar una única compra de campaña de 30 tras la recarga empresarial. La recarga de Personal se puede completar en paralelo. Personal mantiene su renovación prevista sin consumo.

**Responsable sugerido** · Backend

**Depende de** · [[T14 - Conectar la liberación con la recarga|Conectar la liberación con la recarga]]

## Procedimiento

1. Recibir la recarga empresarial de T14 según [[P2 - Aplicación y contratos de datos|P2]]. Comprobar entorno, espacio y tarjeta antes de asociar una compra. La conversión siempre figura como simulada.
2. En sandbox autorizado, si el saldo cubre la prueba, generar una compra de 30 en la tarjeta de la agencia mediante `POST /sandbox/transaction` y consultar el historial. Sin acceso autorizado, usar el simulador local rotulado. Verificar la compra en el historial con estado `SUCCESS` y registrar la variación de saldo. Si el proveedor no confirma, conservar el pendiente y separar la reproducción local de esa orden.
3. Normalizar cada movimiento por proveedor, entorno, tarjeta y `transactionId`. Un evento pendiente reserva y uno final exitoso liquida. Si llega el final primero, registrar el gasto una vez. En una nueva lectura del historial conservar el resultado existente.
4. Solo si se usan webhooks, comprobar la firma sobre los bytes originales según la [API de IziPay](https://izipay.me/api-docs/), deduplicar entregas y responder tras persistir. No exigir un webhook para la rama por historial.

## Criterios de aceptación

- [ ] La compra final registra 3.000 centésimos en Empresas una vez. Personal continúa con gasto cero.
- [ ] Un evento repetido o pendiente posterior al final no crea un gasto ni una segunda reserva.
- [ ] Una referencia de tarjeta ajena se rechaza y queda en revisión. Si se habilitan webhooks, una firma inválida tampoco produce movimientos.

## Prueba de aceptación

Leer dos veces la misma compra confirmada. Reproducir en pruebas el orden final, pendiente, final. Debe existir un único gasto y ninguna reserva residual. Intentar asociarlo a la tarjeta personal y comprobar que ambos saldos se conservan.

## Evidencia a guardar

Pasar a [[T17 - Cerrar el libro de Marketing|T17]] la referencia opaca, importe, moneda, estado final, hora y saldo observado por tarjeta. Indicar si proviene de historial de sandbox, webhook verificado o simulación. No guardar la respuesta completa del proveedor.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T17 - Cerrar el libro de Marketing|Cerrar el libro de Marketing]]
