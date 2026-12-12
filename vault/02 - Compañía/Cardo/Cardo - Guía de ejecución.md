---
nivel: 2
estado: Plan operativo
tags:
- cardo/planes
---

# Cardo · Guía de ejecución

[[00 - Programmable Budgets|Inicio]] · [[Acta fundacional de Cardo v1.0|Acta v1.0]] · [[P1 - Secuencia de implementación|Reloj de 12 horas]] · [[T00 - Ruta de trabajo|29 tareas]]

> [!important] Lo que el jurado tiene que poder comprobar
> Sofía tiene 4.700 en la campaña. ¿Por qué no puede cargar 900? Porque ya liberó 300 de su cupo semanal de 1.000. El equipo tiene que reproducir el rechazo en el validador y explicar dónde terminó cada unidad. La tarjeta personal de Sofía conserva su propio saldo.

**Estado de partida.** La bóveda contiene el plan y las pruebas que deberá pasar la demo. Quedan pendientes la implementación, la ejecución en Cardano, la emisión en sandbox y la validación con clientes.

**Antes de repartir el MVP**, leer [[H0 - Hackatón Cardo|la propuesta de hackatón]] y el resultado de [[H6 - Revisión entre socios|la revisión de los tres socios]]. Distinguir el alcance que acordaron de las alternativas en discusión.

La coordinación asigna los bloques de [[H7 - Plan de acción del MVP|H7]] usando [[H8 - Trabajo en paralelo|H8]]. Los responsables de las tablas son sugerencias. Prevalece el reparto que defina el equipo.

## Encargo para copiar al abrir la sesión

```text
Coordiná el desarrollo de la demo de Cardo en 12 horas.
Buscá en la bóveda 02 - Compañía/Cardo/Cardo - Guía de ejecución.md.
Leé esa guía, los cuatro planes y las preguntas 91–100 del acta v1.0.
Usá H0 y la última revisión de H6 para distinguir el alcance acordado de las mejoras opcionales.
Comprobá el entorno, las bases y el tiempo efectivo antes de repartir trabajo.
Seguí P1 para los cortes y P2 como contrato único de datos.
Lanzá un escuadrón de agentes en paralelo según las bases y el reparto de la guía.
Respetá el reparto de la coordinación. Usá H7 y H8 para priorizar los bloques.
Empezá T04 y T05 en paralelo. Adelantá el panel y las pruebas con los ejemplos de P2.
Implementá Crear tarjeta desde Cardo en IziPay Sandbox autorizado. Empezá por Empresas.
Comprobá emisión, carga, compra de prueba, historial y saldo al reabrir.
Repetí emisión y carga en Personal. Un simulador deja la meta de emisión pendiente.
Construí ambos espacios con saldos separados, cero dinero real
y conversión simulada. Tras liberar 300, evaluá 700, 701 y 900 sin enviarlos.
Integrá solo entregas reproducibles. Rotulá qué se ejecutó y qué se simuló.
Cerrá con T29, tres ensayos de T22 y las limitaciones pendientes.
No edites el acta, no publiques, no contactes terceros ni uses fondos.
Devolvé al equipo la demo local, instrucciones, pruebas y evidencia depurada.
```

## Primera decisión del coordinador

1. **Ubicar el trabajo.** Si hay repositorio, revisar `git status -sb` y `git rev-parse HEAD`. Registrar rama, revisión, cambios preexistentes y destino acordado. Identificar si ya existe implementación. Si falta, proponemos `demo/` como raíz aislada para la siguiente sesión. Reservar `vault/`, `web/`, `dist/` y el generador de notas para documentación.
2. **Confirmar la convocatoria.** El fundador verifica inicio, cierre y huso horario, reglas de IA y trabajo previo, licencias, red requerida, duración del pitch y entregables. Registrar fuente y restricciones. Si el uso de agentes queda sin resolver, preparar el reparto humano y separar cualquier ensayo del material concursante. No presentar material no autorizado.
3. **Congelar un acuerdo mínimo.** Registrar hora límite, dueños, rutas, comandos de arranque y prueba disponibles, versión de [[P2 - Aplicación y contratos de datos|P2]] y modos de demostración. Ingeniería A prueba el entorno Cardano. B verifica el entorno de tarjetas. Ante un faltante, aplicar [[P1 - Secuencia de implementación|los cortes de tiempo]] y continuar con las partes independientes.
4. **Revisar las restricciones de cada área.** [[Cardo - Plan de emprendimiento|Dirección]] fija alcance, [[Cardo - Plan técnico|Técnica]] define la prueba, [[Cardo - Plan financiero|Finanzas]] valida el cierre y [[Cardo - Plan de marketing|Marketing]] limita las afirmaciones a la evidencia disponible. El acta conserva las decisiones de origen. Registrar aparte cualquier enmienda acordada.

## Quién escribe y quién recibe

Las rutas son relativas al proyecto de demo elegido. Son un reparto propuesto para evitar que dos agentes editen el mismo archivo. Si ya existe estructura, adaptar el reparto antes de arrancar. Con pocos agentes, A agrupa reglas y pruebas de red, B agrupa aplicación, tarjetas y libro, y el fundador se ocupa del ensayo.

| Frente y revisión humana | Escritura exclusiva propuesta | Entrega verificable |
|---|---|---|
| Coordinación · B con el fundador | Raíz, configuración común y `shared/` | Arranque limpio, ejemplos de P2, comandos de prueba y lista de responsables. Integra y resuelve cambios compartidos |
| Cardano · A | `chain/` | T05–T08. Entrega a B una evaluación reproducible, la prueba de la salida válida si existe y los tres controles sobre su sucesora |
| Aplicación · B | `app/` | T04 y T19. Entrega a pruebas dos espacios, selector, solicitud, panel y rechazo de acceso cruzado en el servidor |
| Tarjetas · B | `cards/` | T13 y T14. Botón de emisión, tarjeta comprobada, una orden por pago y neto en sandbox |
| Conciliación · B y Finanzas | `ledger/` | T16 y T17. Devuelve a la aplicación ambos cierres, los movimientos y la diferencia por titular |
| Prueba independiente y relato · fundador | `checks/` y `pitch/` | T29 y T22. Reproduce desde cero, registra fallas y entrega el guion ajustado, con respaldo sin datos privados |

**Si un agente necesita tocar algo compartido**, manda al coordinador un caso que falle, cambio mínimo y consumidores afectados. El coordinador actualiza el ejemplo compartido y avisa a quienes deben repetir la prueba. Cada frente puede construir con los ejemplos desde la primera hora. Para aceptar una ficha hay que integrar sus dependencias reales o declarar el alcance simulado.

## Tres entregas que tienen que encajar

1. **Regla → tarjetas.** A entrega el contexto evaluado, el resultado y las referencias de [[P3 - Validador de presupuestos en Aiken|la operación]]. B verifica la salida de pago contra la intención del espacio correcto. El remanente sirve para la siguiente evaluación. Una firma, un cálculo de pantalla o una evaluación favorable por sí solos jamás disparan una recarga.
2. **Tarjetas → libro.** [[P5 - Liquidación y tarjetas IziPay|El adaptador]] informa identificador de orden, estado y neto acreditado. Una respuesta ambigua queda en revisión. [[P6 - Libro contable y conciliación|El libro]] debe soportar la repetición del evento sin cambiar saldos. Conservar cargos desconocidos como pendientes.
3. **Libro → presentación.** Producto compara los dos cierres con [[P0 - Plan de implementación|los ejemplos de control]], intenta cruzar titulares y guarda el resultado de [[T29 - Ensayar Personal y Empresas|T29]]. Marketing usa [[P8 - Ensayo del hackatón y piloto|el guion de P8]] con la versión congelada. Si el ejemplo y el sandbox difieren, mostrar lo observado y explicar la diferencia.

## Qué devuelve cada agente

Usar una fila por prueba. Guardar las evidencias completas fuera de esta bóveda, que alimenta un sitio público. Los ejemplos de abajo son campos a completar.

```text
Ficha / responsable / revisión probada / hora UTC
Archivos cambiados / comando exacto / preparación para repetirlo
Espacio / releaseId / proofMode / cardMode / conversión simulada
Entrada / esperado / observado / pasó, falló o quedó sin probar
Referencia depurada / dependencias satisfechas / pendiente y próximo dueño
```

**Control del integrador.** Otra persona debe poder reproducir desde datos limpios el resultado que se declara. Ejecutar `aiken check` dentro del proyecto del validador cuando exista y los comandos del proyecto de demo registrados al inicio. Repetir con las mismas referencias para el caso de duplicados. `node build.mjs` y `node --test` en la raíz del lector comprueban documentación. La prueba del producto se realiza por separado.

## Cuándo termina la sesión

- [ ] El equipo demuestra la creación en Cardo y el uso en sandbox según [[H0 - Hackatón Cardo|el MVP]]. El simulador queda como respaldo. Si falta una prueba se declara pendiente.

- [ ] Se entregan instrucciones para arrancar, reiniciar datos, reproducir el control válido y el exceso y consultar ambos cierres.
- [ ] Cada escena declara red, evaluación local o prototipo, y sandbox o simulador. La conversión siempre aparece simulada. El respaldo grabado lleva fecha.
- [ ] El fundador recibe tres tiempos de ensayo, limitaciones, riesgos sin resolver y archivos listos para la modalidad que autoricen las bases. El equipo humano controla la entrega externa.
- [ ] La coordinación devuelve fichas verificadas y bloqueadas por separado. Si el validador no se ejecutó, la meta técnica sigue pendiente aunque la presentación funcione.

La tanda siguiente empieza por [[T01 - Validar el programa de IziPay|condiciones del programa]] y [[T02 - Entrevistar al comprador|entrevistas]]. [[T28 - Decidir si se opera con fondos|La decisión sobre fondos]] se toma por línea y necesita responsables humanos. Las automatizaciones para clientes de [[P9 - Extensiones por hitos y agentes|P9]] pertenecen a una expansión futura.
