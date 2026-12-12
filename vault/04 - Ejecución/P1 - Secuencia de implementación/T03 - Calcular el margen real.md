---
nivel: 4
tags:
- pb/tarea
estado: Pendiente
etapa: Piloto
rol: Finanzas
depende:
- T01
- T02
---

# Calcular el margen real

[[T00 - Ruta de trabajo|Ejecución]] / [[P1 - Secuencia de implementación|Secuencia de implementación]] / **T03** · Piloto

Saber si el precio cubre cada cliente bajo condiciones reales.

**Responsable sugerido** · Finanzas

**Depende de** · [[T01 - Validar el programa de IziPay|Validar el programa de IziPay]] · [[T02 - Entrevistar al comprador|Entrevistar al comprador]]

## Procedimiento

Reemplazar las tasas ilustrativas de [[N4 - Ingresos y economía por cliente|Ingresos y economía por cliente]] por una cotización. Separar costos propios de importes trasladados. Modelar distintas cantidades de tarjetas y recargas por el mismo volumen.

## Criterios de aceptación

- [ ] Los ingresos excluyen el capital procesado y las devoluciones pactadas.
- [ ] La comparación muestra margen, neto recibido y costo total para el cliente.

## Prueba de aceptación

Reproducir primero USD 149 menos 20 fijos y 100 variables. Deben quedar 29 de contribución. Después variar el volumen y buscar dónde cambia el signo.

## Evidencia a guardar

Tabla con fuente de cada tarifa y recomendación de precio.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T21 - Comparar rutas de conversión|Comparar rutas de conversión]]
