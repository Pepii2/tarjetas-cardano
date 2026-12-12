---
nivel: 2
tags:
- pb/compania
estado: Propuesta
---

# Stack y arquitectura ejecutiva

[[00 - Programmable Budgets|Inicio]] / [[N0 - La compañía|Compañía]] / **N5**

**Dos espacios, una aplicación de prueba.** Sofía aparta el presupuesto de sus suscripciones y autoriza una campaña de la agencia. El panel usa dos tarjetas enmascaradas y dos historiales. El servidor controla la relación de cada tarjeta con el titular de los fondos.

## Elección para las 12 horas

| Necesidad | Decisión inicial | Criterio para sostenerla |
|---|---|---|
| Panel | Una vista web en TypeScript con dos plantillas | Recuperar el estado al alternar de espacio |
| Reglas de aplicación | Servicio local de Node.js con sesión de prueba | Denegar cruces antes de consultar o recargar |
| Persistencia | SQLite local si está disponible | Repetir una confirmación incluso tras reiniciar sin otra acreditación |
| Presupuesto | Un validador Aiken para las dos ventanas | Ejecutar y explicar los controles positivo y negativo fuera del panel |
| Cadena | Cardano Preprod, una wallet de prueba y un solo SDK conocido | Verificar entrada, pago y remanente con una inclusión observada |
| Tarjetas | IziPay Sandbox autorizado. Simulador solo para ensayar | Crear las tarjetas en Cardo, verificar recargas, compra empresarial e historial |

Al comenzar, elegí el SDK que permita completar antes [[T05 - Conectar wallets de prueba|T05]]. Si Preprod no está disponible, conservá las pruebas locales de Aiken. Si solo hay interfaz, identificá el prototipo. El estado de la red y el del emisor se informan por separado.

## Cómo arrancan en paralelo

Ingeniería A usa los datos de [[P2 - Aplicación y contratos de datos|P2]] para probar las reglas. Ingeniería B utiliza los mismos casos locales para construir la vista, registrar una orden única y comparar movimientos. Producto prepara el relato y comprueba que se entienda la diferencia entre cupo y saldo de tarjeta. Integrar al llegar la evidencia de cada parte.

El lector web de esta bóveda sirve para consultar el plan. La aplicación a construir necesita su propio servidor de prueba. Ninguna credencial, archivo con claves o respuesta completa del emisor debe quedar en notas públicas, navegador, capturas o registros.

## Qué queda para el piloto

Evaluar PostgreSQL para varios usuarios y procesamiento en segundo plano solo si lo requiere el volumen. Exigir aislamiento por titular, doble firma empresarial acumulada, recuperación y revisión independiente antes de operar. Ver [[Cardo - Plan técnico|cronograma técnico]] y [[N6 - Por qué Cardano|elección de red]].

## Del planteo a la implementación

[[P2 - Aplicación y contratos de datos|Aplicación y contratos de datos]] · [[P3 - Validador de presupuestos en Aiken|Validador de presupuestos en Aiken]] · [[P4 - Tiempo, firmas y concurrencia|Tiempo, firmas y concurrencia]] · [[P6 - Libro contable y conciliación|Libro contable y conciliación]]
