---
nivel: 3
estado: Propuesta
tags:
- cardo/hackaton
---

# Marketing y jurado

[[H0 - Hackatón Cardo|Plan del hackatón]] · [[H1 - Decisiones del CEO|Decisiones del CEO]] · [[P8 - Ensayo del hackatón y piloto|Guion completo]]

**Defiendo empezar con «Sin tarjeta».** Sofía dirige una agencia. Desde Cardo crea la tarjeta de campaña, comprueba el débito en el historial del proveedor y vuelve a su espacio personal. El jurado ve dos titulares, dos presupuestos y una compra verificable.

## Versión de 60 segundos

Son tiempos de relato. La emisión puede demorar. Si hace falta, usá una reproducción fechada y rotulada de la prueba autorizada. Conservá visibles «IziPay Sandbox», «Conversión simulada» y «USD 0 reales». Decí solo lo que se haya verificado.

- **0–15 s.** En [[H3 - Producto y uso real|Empresas]], pulsar **Crear tarjeta de prueba**. «Sofía empieza sin tarjeta. Cardo pide una al sandbox de IziPay». Mostrar la emisión confirmada y los últimos cuatro dígitos.
- **15–30 s.** Cargar 300 y leer el neto observado. Con saldo suficiente, pulsar **Probar compra de 30**. «Acá está el débito final en el historial de IziPay». Mostrar el [[H4 - Finanzas de la demo|saldo comprobado]].
- **30–45 s.** Crear desde Cardo otra tarjeta en Personal. «De los 60 del mes liberamos 20. Quedan 40 de cupo. ¿Alcanza lo acreditado para renovar por 20?». Comparar sin comprar.
- **45–60 s.** Volver a Empresas y actualizar la página. «La compra sigue ahí, una sola vez. La campaña conserva 4.700, pero esta semana solo puede liberar 700 más». Mostrar el saldo persistido y el resultado independiente si existe.

## Que el jurado lo compruebe

Después de la primera carga por espacio, invitar a elegir un importe con hasta dos decimales en **Evaluar sin enviar**. El servidor calcula sin crear otra orden. Por separado, [[H2 - Técnica del MVP|Aiken local]] debe admitir 700 y rechazar 701 y 900 sobre el mismo estado empresarial, sin enviar ninguna variante. Sin esa prueba queda pendiente el [[Acta fundacional de Cardo v1.0#Hackatón, MVP y futuro de la compañía|punto 93]].

## Objeciones

- **¿Ya pasan el dinero de Cardano a la tarjeta?** Probamos [[H9 - Cotizaciones con Minswap y NEAR Intents|dos cotizaciones independientes]]. La conversión se simula. Falta verificar la entrega de USDT, la acreditación y la devolución si algo falla. El tiempo estimado de NEAR cubre solo su intercambio.
- **¿Se puede pagar en un comercio real?** Demostramos actividad de prueba. La habilitación comercial sigue pendiente.
- **¿Qué pasa si IziPay demora?** Consultamos el estado sin repetir órdenes. El simulador local sirve solo de respaldo. Por sí solo deja incumplida la meta de tarjeta funcional.

Si falta tiempo, trasladar la interacción libre a preguntas y reservar 15 minutos de ensayo para practicar el paso a la reproducción.
