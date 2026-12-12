---
nivel: 4
tags:
- pb/tarea
estado: Pendiente
etapa: Demo
rol: Integración
depende:
- T04
---

# Emitir una tarjeta en sandbox

[[T00 - Ruta de trabajo|Ejecución]] / [[P5 - Liquidación y tarjetas IziPay|Liquidación y tarjetas IziPay]] / **T13** · Demo

Desde «Sin tarjeta», permitir que el titular toque **Crear tarjeta** dentro de Cardo y reciba una tarjeta emitida por el sandbox, asociada solo a su espacio. Una imagen de tarjeta o un registro creado localmente deja la prueba pendiente.

**Responsable sugerido** · Integración

**Depende de** · [[T04 - Separar empresas y permisos|Separar empresas y permisos]]

## Procedimiento

1. En H0–1, B verifica el permiso de integración, el entorno de prueba, el saldo ficticio para dos emisiones y las recargas, y el cupo de tarjetas. Revisar los [términos de acceso API](https://izipay.me/terms-conditions) y la [documentación Business](https://izipay.me/api-docs/). Mantener la credencial solo en el servidor. Interrumpir si el entorno es incierto o de producción.
2. Crear primero Empresas. El servidor valida el permiso, reserva la emisión y guarda su clave de idempotencia antes del envío. Una sola solicitud lógica por titular, espacio y tarjeta. El primer clic llama a `POST /cards/issue` con correo de prueba autorizado, `card_type` explícito, `client_card_ref` opaco, `pay_currency = balance` y `X-Idempotency-Key` estable. La tarjeta personal usa otra referencia y otra clave.
3. Guardar la relación de `card_id` con `e01` o `p01` en servidor. Solo mostrar «Emitida» tras verificar `issue_status = issued`. Un pendiente ofrece «Consultar estado» y bloquea la recarga. Si se pierde la respuesta, recuperar el estado o repetir la misma solicitud con la misma clave según las condiciones del proveedor. No iniciar otra emisión.
4. Mostrar alias, marca, últimos cuatro dígitos si están disponibles y saldo verificado. Filtrar los campos en el servidor antes de responder. Excluir número completo, vencimiento, CVV, correo y credenciales de registros, navegador, capturas y bóveda. Recargar la página debe recuperar la misma tarjeta.

## Criterios de aceptación

- [ ] Ambos espacios empiezan sin tarjeta. Cada botón devuelve una referencia distinta y se comprueba el saldo inicial de cada tarjeta. El costo de emitir se registra por separado de los presupuestos.
- [ ] La repetición de cada operación conserva su tarjeta vinculada. Ninguna llamada utiliza producción.

## Prueba de aceptación

Registrar doble clic en el botón, recargar la página y cotejar en el listado de sandbox una sola tarjeta por espacio. Consultar una desde el contexto de la otra debe fallar por T04. Si solo se probó el simulador, dejar pendiente la verificación del proveedor.

## Evidencia a guardar

Dos referencias depuradas, entorno real del ensayo y conteo por perfil sin respuestas sensibles.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T14 - Conectar la liberación con la recarga|Conectar la liberación con la recarga]]
