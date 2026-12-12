---
nivel: 3
tags:
- pb/plan
estado: Propuesta
---

# Ensayo del hackatón y piloto

[[00 - Programmable Budgets|Inicio]] / [[P0 - Plan de implementación|Implementación]] / **P8** · [[Cardo - Guía de ejecución|Guía de ejecución]]

**El jurado empieza con «Sin tarjeta».** Sofía es una diseñadora ficticia. En Empresas aprueba con fondos propios de la agencia. En Personal prepara sus suscripciones. Debe poder crear ambas tarjetas desde Cardo, cargarlas y comprobar una compra de prueba en el historial de Empresas.

## Preparación

El fundador confirma bases y duración del pitch en la primera hora. Seguí [[P1 - Secuencia de implementación|P1]] y el [[Cardo - Plan técnico|cronograma de 12 horas]]. Antes de emitir, verificá permiso para IziPay Sandbox, capacidad para dos tarjetas y saldo ficticio para las emisiones y las dos cargas. Mostrar **Tarjeta de prueba · Conversión simulada · USD 0 reales**.

Usá [[P2 - Aplicación y contratos de datos|P2]] y [[T29 - Ensayar Personal y Empresas|T29]] para comprobar los dos espacios. Guardá una reproducción fechada del recorrido desde cero, con comprobantes depurados. Los identificadores privados, credenciales y datos completos de tarjetas quedan fuera de las capturas y de la bóveda pública.

A la hora 9 cerrá alcance. Entre las horas 10 y 12 reservá tiempo para tres ensayos y entrega. Reutilizá evidencia rotulada cuando corresponda. Mostrar una tarjeta ya existente permite revisar el historial, pero no demuestra una nueva emisión en vivo.

## Guion de ensayo

Los tres minutos distribuyen el relato. La emisión y acreditación pueden demorar. Si una operación sigue pendiente, mostrá su estado. Pasá a evidencia previa identificada como «Reproducción» con fecha y entorno si existe. El [[H5 - Marketing y jurado|guion de 60 segundos]] conserva las dos emisiones y la compra.

| Reloj | Qué mostrar | Qué decir o comprobar |
|---|---|---|
| 0–25 s | Empresas · Campaña · Sin tarjeta | «Sofía dirige una agencia y necesita delegar la pauta de esta semana». Pulsar **Crear tarjeta de prueba** en Cardo. Mostrar solicitud, confirmación del sandbox, alias, últimos cuatro dígitos y saldo inicial. |
| 25–55 s | Calcular y confirmar 300 | «La campaña tenía 5.000 y permite liberar 1.000 esta semana. Quedan 4.700 en la partida y 700 de cupo». Distinguir la cotización del neto realmente acreditado. Leer cargos y saldo observados. |
| 55–85 s | **Probar compra de 30** | Con saldo suficiente, pulsar una vez. Consultar historial y saldo de IziPay. Señalar la compra final por 30 y explicar la variación. Si no coincide, dejarla en revisión. |
| 85–115 s | Personal · Suscripciones · Sin tarjeta | Crear otra tarjeta desde Cardo y verificar su emisión. «Sofía libera 20 de sus 60 mensuales. Quedan 40 de partida y 40 de cupo». Comparar el saldo observado con la renovación prevista de 20. Avisar el faltante si existe. No comprar en Personal. |
| 115–135 s | Volver a Empresas y recargar la página | Identificar la misma tarjeta enmascarada, la única carga de 300, una sola compra final de 30 y el mismo saldo observado. Verificar que Personal sigue separado. |
| 135–165 s | Controles independientes del cupo | «Si quedan 4.700, ¿por qué no puede liberar 900? Porque excede el cupo semanal restante en 200». Mostrar las tres evaluaciones si se ejecutaron. |
| 165–180 s | Invitación | «Probamos abonos de software de USD 4 para personas y USD 99 para empresas, más cargos externos. Buscamos dos agencias para comparar tiempos de cierre». |

## Qué puede decir el presentador

**Tarjetas.** La prueba funcional exige dos emisiones desde Cardo en IziPay Sandbox autorizado, dos cargas acreditadas, una compra final de 30 verificada en Empresas y saldos persistentes. Ante incertidumbre, consultar el estado sin repetir órdenes. Si falta evidencia, declarar qué quedó pendiente. El simulador local solo sirve de respaldo y no satisface la meta de tarjeta funcional. La demostración tampoco prueba habilitación comercial.

**Liberaciones.** Declarar Preprod solo con inclusión verificada por perfil. Aiken local prueba la regla fuera de la aplicación. Una pantalla sin validador es un prototipo. La conversión se simula siempre, incluso si hay comprobantes de ambos sistemas.

**Controles del segundo pedido.** Después de la primera carga por espacio, invitar al jurado a elegir un importe con hasta dos decimales en **Evaluar sin enviar**. El servidor responde sin escribir movimientos. Por separado, [[T08 - Aplicar el cupo semanal|Aiken local]] debe admitir 700 y rechazar 701 y 900 por cupo sobre la misma salida de 4.700 y acumulado 300. Las tres variantes se evalúan sin envío. Un fallo de conexión no prueba un rechazo.

## Segunda ronda

- **Cierre.** En [[H4 - Finanzas de la demo|el cierre del sandbox]] usar netos y cargos observados. Los costos de emisión corresponden al programa. Solo en el simulador local usar los ejemplos ilustrativos de Personal (40 + 19 + 1 = 60) y Empresas (4.700 + 264 + 30 + 6 = 5.000).
- **Custodia.** [[T10 - Recuperar fondos al vencer|El rescate]] es una prueba adicional pendiente hasta reunir evidencia. Diferenciar los fondos en la partida del saldo externo.
- **Modelo.** Mostrar [[N4 - Ingresos y economía por cliente|costos y contribución]] por producto. Si preguntan por el destino, abrir [[T07 - Liberar 300 y proteger el remanente|el control de salida]] solo si fue verificado.

## Fichas de ejecución

- [[T29 - Ensayar Personal y Empresas|T29 · Ensayar Personal y Empresas]]
- [[T22 - Ensayar los tres minutos|T22 · Ensayar los tres minutos]]
- [[T23 - Validar un cierre con el cliente|T23 · Validar un cierre con el cliente]]

## Decisiones de compañía

[[Cardo - Plan de marketing|Plan de marketing]] · [[N1 - Pitch y demostración|Pitch y demostración]] · [[N8 - Alcance y evolución del producto|Alcance y evolución del producto]] · [[N2 - Cliente y proceso de venta|Cliente y proceso de venta]]
