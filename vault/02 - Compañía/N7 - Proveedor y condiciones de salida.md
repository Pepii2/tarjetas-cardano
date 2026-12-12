---
nivel: 2
tags:
- pb/compania
estado: Propuesta
---

# Proveedor y condiciones de salida

[[00 - Programmable Budgets|Inicio]] / [[N0 - La compañía|Compañía]] / **N7**

**El equipo informó que IziPay confirmó la posibilidad de emitir tarjetas.** Queda por documentar qué modalidades comerciales, usuarios y países cubre ese acuerdo. Una confirmación de emisión por sí sola deja abiertos los permisos para operar tesorerías de terceros.

## Qué podemos preparar
La [API Business de IziPay](https://izipay.me/api-docs/) describe emisión, recargas, devolución de saldo a la cuenta del programa, movimientos y eventos. El sandbox admite compras simuladas. Una notificación de compra pendiente significa que ya hubo autorización. No alcanza para ofrecer un veto preventivo por comercio.

## Agenda concreta para el proveedor
- ¿Qué entidad contrata, quién es el emisor y qué verificaciones aplican a la empresa, sus usuarios y sus beneficiarios?
- ¿Se permiten empleados, proveedores y compras automatizadas? Pedir una matriz por país y producto.
- ¿Cómo separan saldos por empresa? ¿Qué sucede ante un bloqueo de cuenta, un contracargo o una salida del programa?
- ¿Qué cuesta emitir, recargar, retirar, convertir y operar por moneda? Solicitar una cotización con importes netos.
- ¿Existe una ruta para USDCx en Cardano? ¿Quién hace la conversión y qué evidencia emite?
- ¿Hay autorización sincrónica, reglas MCC, límites por compra y controles de acumulación? Pedir una prueba reproducible.
- ¿Cómo se muestran los datos sensibles sin almacenarlos en nuestros sistemas? ¿Qué exige el acuerdo sobre incidentes y soporte?

## Criterio de lanzamiento
Documentar respuesta, responsable, fecha, anexo contractual y prueba por cada capacidad crítica. Mantener el piloto en entorno de prueba mientras falte resolver custodia, obligaciones aplicables, camino de salida o costos. Revisar los [términos publicados](https://izipay.me/terms-conditions) junto con el contrato B2B y asesoría para el país elegido.

Ver [[T01 - Validar el programa de IziPay|Validar el programa de IziPay]] y [[T28 - Decidir si se opera con fondos|Decidir si se opera con fondos]]. Evitar vender anonimato, liquidación instantánea o recuperación automática del saldo bancario.


## Del planteo a la implementación

[[P5 - Liquidación y tarjetas IziPay|Liquidación y tarjetas IziPay]] · [[P7 - Control de acceso y continuidad|Control de acceso y continuidad]]
