---
nivel: 3
tags:
- pb/plan
---

# Plan de implementación

[[00 - Programmable Budgets|Inicio]] / [[N0 - La compañía|Compañía]] / **03** / [[T00 - Ruta de trabajo|Ejecución]] · [[Mapa del proyecto.canvas|Mapa visual]]

Construí primero un recorrido que sobreviva a dos errores concretos. Alguien intenta exceder su límite y una recarga pierde la respuesta del proveedor.

## Secuencia, producto y reglas

- [[P1 - Secuencia de implementación|P1 · Secuencia de implementación]]
- [[P2 - Aplicación y contratos de datos|P2 · Aplicación y contratos de datos]]
- [[P3 - Validador de presupuestos en Aiken|P3 · Validador de presupuestos en Aiken]]
- [[P4 - Tiempo, firmas y concurrencia|P4 · Tiempo, firmas y concurrencia]]

## Dinero, operación y pruebas

- [[P5 - Liquidación y tarjetas IziPay|P5 · Liquidación y tarjetas IziPay]]
- [[P6 - Libro contable y conciliación|P6 · Libro contable y conciliación]]
- [[P7 - Control de acceso y continuidad|P7 · Control de acceso y continuidad]]
- [[P8 - Ensayo del hackatón y piloto|P8 · Ensayo del hackatón y piloto]]
- [[P9 - Extensiones por hitos y agentes|P9 · Extensiones por hitos y agentes]]

## Una misma operación de punta a punta

```mermaid
flowchart TD
  A["Marketing · 5.000"] --> B{"¿Puede liberar 300?"}
  B -->|Sí| C["4.700 protegidos y 700 de cupo semanal"]
  B -->|No| D["Se conserva la partida anterior"]
  C --> E["Conversión simulada · 300 en tránsito"]
  E --> F["Sandbox · 294 en tarjeta y 6 de comisión ilustrativa"]
  F --> G["Compra de 30 · quedan 264"]
  C --> H["Segundo retiro de 900 rechazado"]
```

La cifra de 6 es un ejemplo. Para el ensayo con el proveedor, usar los importes devueltos y registrar el resultado de [[T17 - Cerrar el libro de Marketing|Cerrar el libro de Marketing]].
