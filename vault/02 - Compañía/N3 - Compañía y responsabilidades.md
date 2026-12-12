---
nivel: 2
tags:
- pb/compania
estado: Propuesta
---

# Compañía y responsabilidades

[[00 - Programmable Budgets|Inicio]] / [[N0 - La compañía|Compañía]] / **N3**

**Qué vende Cardo.** Software para asignar presupuestos y explicar qué se liberó y cuánto llegó a una tarjeta. En Personal el titular controla su dinero. En Empresas la organización controla su capital y designa a los usuarios autorizados. Administrar fondos de clientes de una agencia queda fuera del primer piloto.

## Activos que conviene conservar
El producto propio comprende el modelo de permisos, los validadores, la experiencia de aprobación, el historial de decisiones y la conciliación. Guardar referencias internas estables permite mantener el historial al cambiar de proveedor. Una tarjeta ya emitida y su saldo requieren un proceso de cierre o migración acordado con el emisor.

## Responsables propuestos
| Decisión | Responsable | Segunda revisión |
|---|---|---|
| Alcance, mensaje, pilotos y precio | Fundador de Negocios Digitales | Finanzas comprueba costos y Técnica revisa promesas |
| Firma y rescate de cada partida | Titular personal o firmantes de la organización | Ingeniería A prueba el mecanismo sin conservar claves |
| Validador y política acumulada | Ingeniería A | Revisor externo de la versión antes de habilitar fondos |
| Aplicación, órdenes y conciliación | Ingeniería B | Operaciones documenta diferencias y Finanzas revisa ajustes |
| País y modalidad con dinero real | Dirección de Cardo por decisión documentada del equipo | Asesoría local, proveedor y revisión independiente |

En el equipo inicial de tres, Finanzas y Operaciones son funciones a asignar. Antes de un piloto real, identificar responsable y suplente. Quien inicia un ajuste de saldo no puede aprobarlo. Una segunda revisión interna no sustituye la evaluación externa de [[T27 - Revisar permisos y contratos|T27]].

## Encargo a los agentes de ejecución

El fundador fija el alcance y recibe los resultados. Ingeniería A entrega a B la referencia de operación, entorno y resultado del validador. B devuelve el neto, la referencia de tarjeta enmascarada y el cierre por titular. Producto contrasta ambos contra [[T29 - Ensayar Personal y Empresas|T29]]. Ante un desvío, conservar la evidencia y devolver la tarea al responsable.

Los agentes preparan análisis, pruebas y borradores según el encargo. La ficha por sí sola no autoriza a contactar terceros, gastar, firmar contratos, publicar ni mover dinero. Para cambiar una decisión del acta seguir el [[Cardo - Plan de emprendimiento#Cómo mantener la base fundacional|procedimiento de revisión]].

## Una decisión por reunión
- **Semanal de producto.** Revisar una objeción de ventas, un caso de uso y una decisión de alcance.
- **Cierre operativo.** Revisar fondos en tránsito, antigüedad de pendientes, discrepancias y costo efectivo.
- **Antes de ampliar el piloto.** Revisar términos del programa, evidencia de recuperación y margen por cuenta.

## Qué exige un segundo proveedor
Identificar tarjetas abiertas, resolver compras pendientes y acordar el destino de cada remanente. Probar que el mismo informe puede leer movimientos viejos y nuevos. El cliente debe poder exportar la historia aunque se retire el primer proveedor.

Ver [[N7 - Proveedor y condiciones de salida|Proveedor y condiciones de salida]] para el alcance contractual y [[N5 - Stack y arquitectura ejecutiva|Stack y arquitectura ejecutiva]] para los componentes que cambian.


## Del planteo a la implementación

[[P1 - Secuencia de implementación|Secuencia de implementación]] · [[P7 - Control de acceso y continuidad|Control de acceso y continuidad]]
