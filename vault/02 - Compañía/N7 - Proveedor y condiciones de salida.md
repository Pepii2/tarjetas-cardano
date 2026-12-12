---
nivel: 2
tags:
- pb/compania
estado: Propuesta
---

# Proveedor y condiciones de salida

[[00 - Programmable Budgets|Inicio]] / [[N0 - La compañía|Compañía]] / **N7**

**El equipo informó una posibilidad de emisión.** La modalidad contratada, las entidades responsables, el país y la autorización para cada producto siguen pendientes. Los [términos de IziPay](https://izipay.me/terms-conditions) describen un intermediario y condiciones específicas para operar por API.

## Qué habilita la demo

A la hora 1, Ingeniería confirma si hay acceso y permiso de prueba. Crear dos tarjetas desde Cardo en el sandbox autorizado. El simulador local permite ensayar durante un bloqueo. Solo con evidencia del proveedor se aprueba el requisito de emisión. La conversión se simula siempre. Una prueba de sandbox no acredita autorización comercial. La validación contractual de [[T01 - Validar el programa de IziPay|T01]] queda fuera de la ruta crítica de las 12 horas.

## Matriz de diligencias por país y producto

El agente comercial prepara una fila por requisito para Personal y otra para Empresas. Registrar respuesta, contraparte, vigencia, referencia documental privada, prueba observada y estado «confirmado», «pendiente» o «no permitido». No copiar datos personales, acuerdos confidenciales ni credenciales en la bóveda publicada.

| Requisito | Evidencia mínima |
|---|---|
| Titular y uso permitido | Personal para adultos que pagan herramientas propias. Empresas para empleados autorizados de una agencia con capital propio. Verificar por separado residencia, suscripciones, publicidad y requisitos de identificación. |
| Tramo y responsabilidad | Razón social y función de quien emite, custodia, convierte y resuelve reclamos. Identificar quién recibe, transmite y ejecuta la orden. |
| Saldos y salida | Protección contractual y atribución por titular, restricciones de retiro, contracargos, plazos y restitución ante cierre o suspensión. |
| Cotización | Emisión, mantenimiento, conversión, red, recarga, compras, rechazos, retiros e impuestos aplicables con moneda, redondeo y alcance. |
| Datos de tarjeta | Mecanismo aprobado para mostrar credenciales al titular, soportar incidentes y exportar historial sin datos sensibles. |
| Opciones futuras | Separar autorización previa, reglas por comercio, financiación justo a tiempo, agentes y ruta directa desde USDCx. Pedir evidencia específica antes de cada promesa. |

La [API de IziPay](https://izipay.me/api-docs/) indica que una compra pendiente ya fue autorizada. Para anunciar un bloqueo preventivo, pedir una operación aceptada y otra rechazada por el emisor antes de reservar fondos. Si esa capacidad resulta imprescindible para el comprador y sigue sin probarse, no ofrecerla.

## Cuándo detener el pase a operación

Si quedan dudas sobre titularidad, segregación, retiro, habilitación, costos o responsabilidades, mantener esa línea en pruebas. Una cuenta conjunta sin protección suficiente bloquea fondos reales. El piloto inicial excluye dinero de anunciantes administrado por terceros y compras autónomas. Elevar el resultado por separado a [[Cardo - Plan financiero|Finanzas]] y [[T28 - Decidir si se opera con fondos|Dirección]].

## Del planteo a la implementación

[[P5 - Liquidación y tarjetas IziPay|Liquidación y tarjetas IziPay]] · [[P7 - Control de acceso y continuidad|Control de acceso y continuidad]]
