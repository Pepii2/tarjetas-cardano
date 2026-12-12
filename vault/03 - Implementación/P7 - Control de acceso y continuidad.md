---
nivel: 3
tags:
- pb/plan
estado: Propuesta
---

# Control de acceso y continuidad

[[00 - Programmable Budgets|Inicio]] / [[P0 - Plan de implementación|Implementación]] / **P7**

**Escenario de diseño.** La plataforma deja de responder o un operador pierde su acceso. La empresa necesita reconstruir la posición y recuperar el capital que siga protegido una vez cumplidas las condiciones acordadas.

## Quién puede hacer qué
| Rol | Permitido | Límite que hay que probar |
|---|---|---|
| Solicitante | Pedir fondos de su partida | No aprueba en nombre de otro firmante |
| Aprobador | Firmar un cuerpo concreto | No reutiliza firma ante un nuevo destino |
| Operador | Investigar una recarga | No puede editar unilateralmente el libro |
| Servicio de liquidación | Ejecutar una orden confirmada | No decide cuánto permite el contrato |
| Firmantes de rescate | Devolver saldo vencido | Solo al destino predefinido |

## Protección de datos
Separar entornos y organizaciones. Validar la relación entre solicitante, partida y tarjeta antes de firmar y antes de recargar. Mantener claves del cliente fuera del servidor. No almacenar números de tarjeta completos, códigos de seguridad, OTP ni cuerpos crudos de respuestas sensibles en logs. Diseñar una visualización aprobada por el proveedor antes de operar con datos reales.

Validar la firma del webhook sobre sus bytes originales según la [API de IziPay](https://izipay.me/api-docs/). Después normalizar los campos permitidos, persistir el identificador y deduplicar. La firma autentica el mensaje en la integración y no constituye prueba pública independiente de la compra.

## Ensayo de contingencia
Guardar con la empresa red, activo, dirección de rescate, script, parámetros, referencia de partida y guía de reconstrucción. Ensayar con el backend desconectado y wallets de prueba. Comparar saldo antes y después. En paralelo, abrir un procedimiento independiente para tarjetas, compras pendientes y saldo del programa.

Una pausa de emergencia frena nuevas órdenes y exige revisar las que están en vuelo. Las tarjetas ya cargadas precisan controles del emisor. Revisar [[P5 - Liquidación y tarjetas IziPay|Liquidación y tarjetas IziPay]] y [[N7 - Proveedor y condiciones de salida|Proveedor y condiciones de salida]].


## Fichas de ejecución

- [[T20 - Ensayar indisponibilidad y salida|T20 · Ensayar indisponibilidad y salida]]
- [[T27 - Revisar permisos y contratos|T27 · Revisar permisos y contratos]]
- [[T28 - Decidir si se opera con fondos|T28 · Decidir si se opera con fondos]]

## Decisiones de compañía

[[N3 - Compañía y responsabilidades|Compañía y responsabilidades]] · [[N7 - Proveedor y condiciones de salida|Proveedor y condiciones de salida]] · [[N6 - Por qué Cardano|Por qué Cardano]]
