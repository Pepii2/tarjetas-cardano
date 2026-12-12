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

1. Cruzar la matriz de T01 con los cierres y renovaciones de T02. Preparar una fila por titular y mes utilizando [[N4 - Ingresos y economía por cliente|las fórmulas de N4]]. Marcar como hipótesis toda cifra sin medición.
2. Calcular la contribución a USD 4 por titular y USD 99 por organización. Mantener 0 % de comisión propia sobre volumen. Separar la emisión, las recargas y los demás costos del proveedor de los ingresos del software.
3. Comparar el mismo volumen con diferente número de tarjetas y recargas. Registrar qué costos acepta el cliente y cuáles quedarían a cargo de Cardo. Pasar a T21 el máximo absorbible y recalcular al recibir la ruta cotizada.

## Criterios de aceptación

- [ ] Cada línea informa costo mensual total para el cliente, contribución, margen, costo de adquisición y plazo de recupero o motivo por el que no se pudo calcular.
- [ ] La recomendación distingue margen positivo para evaluar piloto y objetivo de crecimiento de al menos 60 % con recupero en hasta tres meses.
- [ ] Si el costo incierto puede eliminar el margen, la decisión sigue pendiente hasta recibir evidencia. Ningún piloto habilita dinero real por esta ficha.

## Prueba de aceptación

Con las hipótesis del [[Cardo - Plan financiero|plan financiero]], reproducir USD 2,50 y 79 de contribución. Absorber un 1 % de 300 y 10.000 debe llevarlas a −0,50 y −21. Verificar el límite de 60 % con 0,10 extra en Personal y el incumplimiento con 0,11. Con cero ventas pagas no presentar un costo de adquisición igual a cero.

## Evidencia a guardar

Pasar a T21 la ficha por producto, fecha de corte, versión de precios, hipótesis, sensibilidad y límites. Entregar al fundador una recomendación por línea y el dato pendiente que podría modificarla.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T21 - Comparar rutas de conversión|Comparar rutas de conversión]]
