---
nivel: 3
estado: Propuesta
tags:
- cardo/hackaton
---

# Producto y uso real

[[H0 - Hackatón Cardo|Plan del hackatón]] · [[H1 - Decisiones del CEO|Decisiones del CEO]] · [[P2 - Aplicación y contratos de datos|Datos de prueba]]

**Sofía crea una tarjeta para la campaña de su agencia, la usa y comprueba el débito.** Después prepara una suscripción personal. El objetivo es emitir desde Cardo una tarjeta por espacio en [IziPay Sandbox](https://izipay.me/api-docs/), con saldo de prueba, cero dinero real y **conversión simulada**.

## Primera pantalla

Abrir **Empresas · Campaña**. Mostrar titular, rol, período, «En el presupuesto», «Podés liberar» y «Sin tarjeta». Sofía aprueba por la agencia y es titular de Personal. El colaborador solo solicita. El servidor rechaza referencias cruzadas antes de consultar saldos o crear órdenes. Al cambiar de espacio se descarta la vista previa y se conserva cada historial.

## Recorrido desde cero

1. **Crear tarjeta de prueba** solicita la emisión al sandbox desde Cardo. Mostrar «Creando» y, al verificar «Emitida», mostrar tarjeta con alias, últimos cuatro dígitos, saldo observado y «Sin movimientos» si corresponde. Claves, número completo, vencimiento, código de seguridad y respuestas crudas quedan fuera del navegador, registros y capturas.
2. **Calcular** con importe libre de hasta dos decimales. Procesar centésimos enteros según P2, sin mover saldo. Exigir retiro parcial dentro del cupo, mínimo admitido y neto positivo. Mostrar cargo y neto estimados identificados como tales.
3. **Confirmar carga** de 300. Quedan 4.700 de los 5.000 y 700 de cupo semanal sobre 1.000. Mostrar por separado emisión, costo de recarga, neto acreditado y saldo observado. Tras la primera carga por espacio, permitir solo **Evaluar sin enviar**. Desde ese estado, 700 pasa, 701 excede por 1 y 900 por 200. Ingeniería A reproduce estos controles en [[T08 - Aplicar el cupo semanal|Aiken local]] por separado.
4. Con saldo suficiente, pulsar **Probar compra de 30** una vez en Empresas. Consultar el historial y saldo del sandbox. Verificar el movimiento final, importe y saldo posterior. Si difieren, mostrar la diferencia en revisión.
5. Abrir **Personal · Suscripciones**, crear su tarjeta y cargar 20 de 60 mensuales. Quedan 40 de cupo. Comparar el neto con la renovación de 20 sin efectuar una compra. Volver a Empresas y actualizar la página. Deben persistir las tarjetas, movimientos y saldos verificados.

## Si algo falla

Bloquear dobles clics y conservar una referencia por operación. Ante desconexión, mostrar «En revisión». **Consultar estado** recupera la misma orden sin reenviar. Una emisión fallida bloquea la carga. Un importe inválido se corrige y recalcula.

El **simulador local de respaldo** usa cargos ilustrativos de 6 en Empresas y 1 en Personal. No cumple la meta de tarjeta funcional. Solo este modo admite reinicio intencional con confirmación.

## Prueba sin ayuda

En [[T29 - Ensayar Personal y Empresas|T29]], dar a una persona ajena al desarrollo solo objetivos e importes. Meta de tres minutos sin pistas, dos emisiones, dos recargas, una compra y cero duplicados. Pedirle que ubique el débito y explique si alcanza para renovar. Registrar tiempos y comprobantes depurados. Un ensayo con tarjetas existentes parte de saldos conocidos y conserva el historial. No cuenta como nueva emisión en vivo.

**Decisión a discutir.** Si el tiempo aprieta, quitar el historial expandido y conservar el comprobante verificado de la compra.
