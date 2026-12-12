---
nivel: 3
tags:
- pb/plan
estado: Propuesta
---

# Secuencia de implementación

[[00 - Programmable Budgets|Inicio]] / [[P0 - Plan de implementación|Implementación]] / **P1**

**Objetivo de la primera entrega.** Seguir una solicitud de 300 desde una wallet de prueba hasta un movimiento conciliado y rechazar una segunda solicitud de 900. Se trabaja con datos ficticios.

## Orden de construcción
| Hito | Trabajo | Prueba de salida |
|---|---|---|
| 0 · Preparación | Validar accesos, roles, hipótesis comerciales y casos | Dos wallets de prueba, partida de 5.000 y sandbox aislado |
| 1 · Regla ejecutable | Crear partida, liberar, preservar remanente y rechazar exceso | Se evalúa el caso de 900 sin depender del frontend |
| 2 · Saldo de tarjeta | Emitir, simular la conversión y conciliar la recarga | Una salida, una orden y una acreditación neta |
| 3 · Cierre | Registrar compras y devoluciones, mostrar saldo y explicar diferencias | El equipo reconstruye el cierre desde las referencias |
| 4 · Demostración | Añadir doble firma y rescate cuando los hitos anteriores funcionen | Otro integrante reproduce el recorrido |
| 5 · Piloto | Resolver responsabilidades, auditoría, conversión y soporte | Acta de salida o decisión de seguir en pruebas |

## Cómo dividir el esfuerzo
Empezá en paralelo con [[T01 - Validar el programa de IziPay|Validar el programa de IziPay]], [[T02 - Entrevistar al comprador|Entrevistar al comprador]], [[T04 - Separar empresas y permisos|Separar empresas y permisos]] y [[T05 - Conectar wallets de prueba|Conectar wallets de prueba]]. Una vez definido el modelo, tarjetas puede usar el caso de prueba de [[T13 - Emitir una tarjeta en sandbox|Emitir una tarjeta en sandbox]] mientras contratos completa [[T07 - Liberar 300 y proteger el remanente|Liberar 300 y proteger el remanente]]. Integrar ambos recorridos recién en [[T14 - Conectar la liberación con la recarga|Conectar la liberación con la recarga]]. La prueba de negocio avanza aunque falte una clave de sandbox.

Si el tiempo se acorta, preservar el retiro válido, el rechazo y la explicación contable. Postergar la extensión de agentes, la política global compartida y la migración de emisor. Un evento grabado debe estar rotulado como reproducción.

## Criterio de revisión
Al cerrar cada hito, guardar entorno, versión, entradas, salida esperada, salida observada y referencia anonimizada. Cambiar el estado de la ficha solo al tener evidencia. La matriz completa está en [[T00 - Ruta de trabajo|Ejecución]].


## Fichas de ejecución

- [[T01 - Validar el programa de IziPay|T01 · Validar el programa de IziPay]]
- [[T02 - Entrevistar al comprador|T02 · Entrevistar al comprador]]
- [[T03 - Calcular el margen real|T03 · Calcular el margen real]]

## Decisiones de compañía

[[N8 - Alcance y evolución del producto|Alcance y evolución del producto]] · [[N2 - Cliente y proceso de venta|Cliente y proceso de venta]] · [[N4 - Ingresos y economía por cliente|Ingresos y economía por cliente]] · [[N3 - Compañía y responsabilidades|Compañía y responsabilidades]]
