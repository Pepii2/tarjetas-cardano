---
nivel: 3
estado: Propuesta
tags:
- cardo/hackaton
---

# Qué defendería ante los dos socios

[[H0 - Hackatón Cardo|Plan del hackatón]] · [[H6 - Revisión entre socios]]

**Para aprobar el MVP, Sofía tiene que poder crear dos tarjetas desde Cardo en IziPay Sandbox autorizado.** Primero probamos la de su agencia hasta verificar una compra. Después emitimos la personal y comprobamos su recarga. El simulador sirve de respaldo. Si falta una emisión, el objetivo de la [[Acta fundacional de Cardo v1.0#Hackatón, MVP y futuro de la compañía|respuesta 94]] queda incompleto.

## Qué considero una tarjeta funcional en pruebas

1. **Empresas.** Empezá sin tarjeta. Pulsá «Crear tarjeta», verificá la emisión y cargá 300 de prueba. Con saldo suficiente, simulá la compra de 30 en el sandbox. Volvé a abrir Cardo. La misma tarjeta debe mostrar la compra una sola vez, el historial y el saldo observado.
2. **Personal.** Creá otra tarjeta, cargá 20 de prueba y comprobá si el neto cubre la renovación de 20. Al volver a Empresas, su historial debe seguir intacto.

Usamos saldo ficticio y conversión simulada. El resultado acredita únicamente el recorrido probado en sandbox. **Cero dinero real.**

## Dónde recortaría si se complica

- **Horas 0–1 · «¿Y si falta el acceso?»** El fundador verifica bases y autorización. B comprueba el entorno de prueba. Si falta acceso, el fundador gestiona el bloqueo y B ensaya con datos locales rotulados. Queda pendiente la emisión.
- **Horas 1–2 · «¿Podemos arrancar con una tarjeta creada?»** B prioriza la creación empresarial desde Cardo. Si se demora, quitemos personalización visual y usemos un formulario compartido. Una tarjeta precargada en la pantalla impide verificar el alta.
- **Horas 2–4 · «¿Qué pasa si la recarga no responde?»** B consulta la misma orden sin repetirla. El fundador contrasta bruto, cargos y neto según [[H4 - Finanzas de la demo]]. Postergaría recargas sucesivas para proteger este control.
- **Horas 4–6 · «¿Alcanza con Empresas?»** B termina compra e historial y reutiliza el recorrido de [[H3 - Producto y uso real]] para Personal. Si solo funciona Empresas, mostramos ese resultado como avance parcial.

## Qué hace única a Cardo

Mientras B integra las tarjetas, A demuestra en [[H2 - Técnica del MVP|Aiken local]] por qué, tras liberar 300, quedan 4.700 y apenas 700 de cupo. Evalúa 700, 701 y 900 sin enviarlos. Si las bases exigen red, replanteamos el reparto en la hora 0. En otro caso, A intenta Preprod solo si libera 60 minutos antes de la hora 7 sin quitar tiempo a las pruebas.

Entre las horas 6 y 8, A y B cruzan pruebas y el fundador observa el uso sin ayuda. Duplicados o saldos cruzados bloquean la escena. Reservamos la hora 8 a 9 para corregir. A las 9 congelamos la versión y ajustamos [[H5 - Marketing y jurado|el relato]] a los comprobantes. De 10 a 12 ensayamos tres veces y entregamos sin repetir operaciones externas.
