---
nivel: 3
estado: Propuesta
tags:
- cardo/hackaton
---

# Qué decidir entre los tres

[[H0 - Hackatón Cardo|Plan del hackatón]] · [[H1 - Decisiones del CEO|Posición del CEO]] · [[H2 - Técnica del MVP|Presupuesto de ingeniería]]

**Crear y usar la tarjeta desde Cardo ya está decidido.** La discusión es cómo llegar, qué riesgo asumir y qué quitar. El objetivo base sigue el acta con saldo ficticio de IziPay Sandbox y conversión simulada. Los tres pueden cuestionar la distribución de tiempo y proponer otro recorrido. Comparen cada alternativa por la evidencia que deja, el esfuerzo que exige y lo que se perdería si falla.

## Una reunión de 15 minutos

La pueden hacer antes de empezar o dentro de la primera hora, respetando las bases. El CEO es un agente asesor. La decisión corresponde a ustedes tres.

1. **Minutos 0–3.** Cada uno escribe por separado qué defendería si el jurado solo recordara una escena. El fundador lee las restricciones de la convocatoria. Distinguir requisitos de preferencias.
2. **Minutos 3–8.** A cuestiona la prueba de Cardano. B cuestiona el tiempo de implementación y la experiencia. El fundador cuestiona por qué alguien usaría el producto. Cada uno puede proponer un intercambio con responsable, tiempo y prueba.
3. **Minutos 8–12.** Elegir una versión. Cada ingeniero estima sus propias horas. Revisar el primer momento en que se puede abandonar una integración sin arrastrar al otro.
4. **Minutos 12–15.** Completar el acuerdo de abajo. Si queda un desacuerdo técnico, usar la primera prueba de la hora 1 para resolverlo. Hasta tener evidencia, avanzar con datos locales en las partes permitidas.

## Qué versión elegir

| Alternativa | Aporta | Costo y condición para elegirla |
|---|---|---|
| Tarjetas y Aiken local · recomendada | Dos emisiones y dos recargas desde Cardo. Compra empresarial comprobada y prueba de cupo independiente | H1–9 incluye 5 h de construcción, 2 h de prueba cruzada y 1 h de margen por ingeniero. Requiere API de prueba disponible |
| Sumar Preprod | Además de las tarjetas, referencia verificable de la liberación de 300 | A necesita wallet, tADA, activo, acceso y 60 min liberados antes de H7. Descartar si no hay referencia en H7 |
| Sumar [[H9 - Cotizaciones con Minswap y NEAR Intents\|TECH05]] | Mostrar si USDCx alcanza para la entrega en USDT | Solo si hay 120 min de capacidad libre antes de H8 y avanzan tarjetas y prueba de Cardano. Suprimir primero si amenaza el recorrido, las pruebas o el margen |
| Dos ingenieros sobre tarjetas | Destrabar emisión, recarga o saldo si en H4 aún falla el recorrido de Empresas | A pasa a diagnóstico con B al cerrar los casos mínimos del validador. Se quitan Preprod opcional, historial expandido y personalización |
| Contingencia de 6 horas | Conservar emisión, compra, regla y dos perfiles | Usar [[P1 - Secuencia de implementación#Si quedan solo seis horas\|el reparto de seis horas]]. Una sola emisión deja el objetivo parcial |

Los 60 minutos son un límite de intento para Preprod opcional. Deben salir de terminar antes la parte de A, sin recortar controles, margen ni ensayos. Antes de invertirlos, comprobar que el circuito de tarjetas avanza. La carga de sandbox usa el saldo de prueba del programa. El resultado local de Aiken se demuestra aparte.

**Bloqueo de emisión.** Si en H1 falta acceso o permiso, el fundador identifica qué evidencia deben conseguir. B prepara los estados con datos locales. Si en H2 no hay una tarjeta emitida, revisar entorno, saldo, límites, respuesta y permisos. En H4, priorizar el primer recorrido completo y quitar extras. Sin emisión verificada, el equipo presenta un prototipo con integración pendiente. Una tarjeta creada previamente no demuestra el alta en vivo.

**Si la convocatoria obliga a usar una red específica**, el fundador y A revisan el plan en H0. Dar prioridad al requisito, mantener la emisión, quitar el historial expandido y reemplazar la personalización por datos de prueba fijos. Si no se alcanza, registrar el incumplimiento. El modo local puede servir para mostrar lo construido, sin presumir elegibilidad.

## Qué falta para una compra real

**No confundir el alta técnica con la aceptación en un comercio.** La [documentación del sandbox](https://izipay.me/api-docs/) separa tarjetas de prueba y reales. La confirmación de emisión que recibió el equipo es un punto de partida. Revisar el acuerdo de integración y sus permisos conforme a los [términos de IziPay, sección 11](https://izipay.me/terms-conditions).

Para evaluar un pago real, preparar una enmienda al alcance de la respuesta 94, definir cuál de los dos productos y qué país cubre el programa, identificar al titular autorizado y confirmar con el proveedor los límites, condiciones de identificación, costos y restitución. Aplicar [[T01 - Validar el programa de IziPay|T01]] y [[T28 - Decidir si se opera con fondos|T28]] antes de operar. La evidencia sería una emisión de producción habilitada para ese titular, una compra autorizada y liquidada en un comercio y su conciliación. Un video del sandbox no demuestra eso. No hay autorización para gastar en este plan.

### Si el objetivo final es pagar en un comercio

| Responsable | Antes de pasar de prueba a producción | Evidencia de salida |
|---|---|---|
| Fundador | Acordar con el programa un caso permitido por país y titular. Definir comercio, monto máximo, responsable de gastos y procedimiento ante rechazo | Autorizaciones y revisión de T28 por la línea elegida |
| Ingeniería B | Aislar los entornos y preparar entrega privada de datos al titular, soporte y trazabilidad. No proyectar datos completos de la tarjeta | Emisión y acreditación verificadas con referencias de producción depuradas |
| Titular autorizado y Finanzas | Solo en el piloto aprobado, verificar una única compra permitida y contrastarla contra el historial | Comprobante del comercio, movimiento liquidado y saldo explicado. Una autorización pendiente se informa como tal |

Esta vía lleva su propio plazo. Si el comercio tarda en liquidar, presentar solo el estado observado y completar el cierre después. Para el hackatón se mantiene la versión de prueba del acta.

## Tres desacuerdos que vale la pena resolver

- **«¿Por qué limitar a una sola carga?»** La alternativa es permitir varias en un escenario distinto. Antes de H4, B debe diferenciar un nuevo pedido del reenvío del anterior, repetir la compra sin duplicados y reconstruir los cierres. Si entra, retirar Preprod opcional y volver a correr T29 desde cero.
- **«¿Y si usamos un solo perfil?»** El acta pide dos titulares. Ahorrar tiempo compartiendo formulario y vista, con datos independientes. Para eliminar una línea habría que proponer una enmienda. Si hay poco tiempo para contar la historia, abrir con la campaña y enseñar el espacio personal en la segunda parte.
- **«¿Y si Aiken y el servidor discrepan?»** Conservar la entrada y las dos salidas. Comparar enteros, ventana, máximo y acumulado. Corregir y repetir. Hasta entonces, explicar la divergencia y retirar la afirmación de equivalencia.

Terminada la revisión, la persona que lidera reparte [[H7 - Plan de acción del MVP|las historias y tareas]] con [[H8 - Trabajo en paralelo|las dependencias y puntos de encuentro]].

## Acuerdo para completar

Copiar en una nota de trabajo privada por revisión. La bóveda del proyecto puede hacerse pública. No incluir claves, datos de titulares ni respuestas crudas del proveedor.

```text
Cardo · Revisión del alcance
Fecha y versión
Bases confirmadas y restricciones pendientes
Versión elegida y motivo
Fundador · objeción y respuesta
Ingeniería A · objeción y respuesta
Ingeniería B · objeción y respuesta
Cambio propuesto / trabajo que sale / minutos / responsable
Prueba que debe pasar / hora de decisión / alternativa si falla
Resultado por persona · pendiente, de acuerdo o revisar
Próxima revisión
```

Si la propuesta cambia, entregar este acuerdo junto a la [[Cardo - Guía de ejecución|guía del escuadrón]]. Mantener la versión precedente para comparar. El plan de implementación se adapta a la revisión elegida. El acta permanece intacta.
