---
nivel: 3
tags:
- pb/plan
estado: Propuesta
---

# Control de acceso y continuidad

[[00 - Programmable Budgets|Inicio]] / [[P0 - Plan de implementación|Implementación]] / **P7**

**Objetivo de diseño.** Si Cardo deja de responder, cada titular debe poder reconstruir su posición y, al cumplirse las condiciones, recuperar el capital todavía protegido en Cardano. El saldo que ya llegó al programa de tarjetas requiere un procedimiento separado. Los controles de esta nota están pendientes de prueba.

## Quién puede hacer qué
| Rol | Permitido | Límite que hay que probar |
|---|---|---|
| Titular de Personal | Gestionar sus suscripciones y autorizar una recarga | No comparte saldo ni historial con la agencia aunque trabaje en ella |
| Solicitante | Pedir fondos de su partida | No aprueba en nombre de otro firmante |
| Aprobador de Empresas | Firmar una solicitud para su campaña | El segundo firmante es distinto cuando el acumulado lo requiere. Nadie supera el tope absoluto |
| Operador | Investigar una recarga | No puede editar unilateralmente el libro |
| Servicio de liquidación | Ejecutar una orden confirmada | No decide cuánto permite el contrato |
| Firmantes de rescate | Devolver saldo vencido | Solo al destino predefinido |

## Qué se prueba en cada etapa

**Durante las 12 horas.** Usar perfiles ficticios. Comprobar que una referencia personal enviada desde la agencia no muestra el saldo ni crea una orden, y que volver a Personal conserva sus 40 de cupo mensual. Guardar el resultado en [[T29 - Ensayar Personal y Empresas|T29]]. El control de la aplicación y la regla del validador son pruebas distintas.

**Antes de usar capital del titular.** El firmante ve espacio, titular, últimos dígitos, bruto, costos, neto previsto y vencimiento. La intención firmada vincula espacio, partida, tarjeta opaca, importe, vencimiento y referencia aleatoria. Un control independiente comprueba la correspondencia antes de enviar. Si el destino cambia, descartar la autorización y volver a firmar. Tras la carga, contrastar orden y comprobante del emisor. Ante diferencias, suspender nuevas cargas afectadas y abrir un caso.

**Recuperación según perfil.** En Personal probar la recuperación configurada antes de financiar. En Empresas probar el retiro de un administrador, la rotación autorizada de firmantes y la actualización de la regla en cadena. Verificar que el acceso anterior no pueda generar nuevas liberaciones. Si se perdieron todas las claves sin vía prevista, registrar la limitación y detener el alta.

## Protección de datos
Separar entornos y espacios. Mantener claves del titular fuera del servidor. No almacenar números de tarjeta completos, códigos de seguridad, OTP ni cuerpos crudos de respuestas sensibles en logs. Diseñar una visualización aprobada por el proveedor antes de operar con datos reales. Usar solo datos ficticios o resultados anonimizados en la bóveda pública.

Validar la firma del webhook sobre sus bytes originales según la [API de IziPay](https://izipay.me/api-docs/). Después normalizar los campos permitidos, persistir el identificador y deduplicar. La firma autentica el mensaje en la integración y no constituye prueba pública independiente de la compra.

## Ensayo de contingencia
Entregar al titular la red, activo, dirección de rescate, script, parámetros, referencia de partida y guía de reconstrucción. Ensayar con el backend desconectado y wallets de prueba. Comparar saldo antes y después. En paralelo, abrir un procedimiento independiente para tarjetas, compras pendientes y saldo del programa.

Una pausa de emergencia frena nuevas órdenes y exige revisar las que están en vuelo. Las tarjetas ya cargadas precisan controles del emisor. Revisar [[P5 - Liquidación y tarjetas IziPay|Liquidación y tarjetas IziPay]] y [[N7 - Proveedor y condiciones de salida|Proveedor y condiciones de salida]].


## Fichas de ejecución

- [[T20 - Ensayar indisponibilidad y salida|T20 · Ensayar indisponibilidad y salida]]
- [[T27 - Revisar permisos y contratos|T27 · Revisar permisos y contratos]]
- [[T28 - Decidir si se opera con fondos|T28 · Decidir si se opera con fondos]]

## Decisiones de compañía

[[N3 - Compañía y responsabilidades|Compañía y responsabilidades]] · [[N7 - Proveedor y condiciones de salida|Proveedor y condiciones de salida]] · [[N6 - Por qué Cardano|Por qué Cardano]]
