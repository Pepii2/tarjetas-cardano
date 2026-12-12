---
nivel: 3
estado: Propuesta
tags:
- cardo/hackaton
---

# Cómo repartir el trabajo

[[H7 - Plan de acción del MVP|Historias y subtareas]] · [[H0 - Hackatón Cardo|Objetivo de las 12 horas]] · [[H6 - Revisión entre socios|Cambios de alcance]]

**Vos decidís quién toma cada bloque y quién integra.** El primer punto de encuentro es una tarjeta de Empresas creada desde Cardo hacia la hora 2. La otra prueba que tiene que avanzar desde el comienzo es la regla de gasto en Aiken. Ninguna de las dos necesita esperar a que esté listo el panel completo.

## La base que comparten los tres

| Base | Qué se acuerda antes de distribuir |
|---|---|
| Alcance | [[H0 - Hackatón Cardo\|H0]] fija dos emisiones, dos cargas, una compra verificable, aislamiento y control de cupo. El acta v1.0 permanece intacta |
| Datos | [[P2 - Aplicación y contratos de datos\|P2 v1]] da identificadores, ejemplos, estados y operaciones. Los importes viajan en centésimos enteros. La interfaz muestra 300 cuando recibe 30000 |
| Trabajo | [[H7 - Plan de acción del MVP\|H7]] es la lista para repartir. Las fichas T del [[T00 - Ruta de trabajo\|tablero]] son las pruebas de referencia. [[P1 - Secuencia de implementación\|P1]] marca el reloj |
| Implementación propuesta | Una app web en TypeScript con servidor Node.js, persistencia local en SQLite, un adaptador para IziPay Sandbox y un validador independiente en Aiken. Si ya hay una base elegida, conservarla cuando cumpla estas pruebas |

El repositorio actual contiene la documentación y su lector. Para desarrollar, acuerden una raíz de demo separada. El primer integrante que integra comparte la misma revisión de partida, instrucciones de arranque, datos ficticios y comandos de prueba. Si usan Git, propongo una rama corta por bloque desde esa revisión. Revisar el estado actual antes de empezar y juntar las entregas en cada corte.

## Primeros 15 minutos

1. Confirmá las bases, uso permitido de IA y código previo, hora límite, requisitos de red y acceso al sandbox. Los puntos sin verificar quedan visibles.
2. Pedile a cada uno que explique qué devuelve al resto. Nombrá a una sola persona para aceptar cambios del contrato P2, la configuración y la integración.
3. Repartí los bloques. Los nombres A y B que aparecen en las otras notas son propuestas de organización. Cada bloque tiene una persona responsable y otra que prueba la entrega.
4. Fijá el primer control. La app abre en Empresas, muestra «Sin tarjeta» y sabe qué respuesta espera del proveedor. El validador ya tiene los dos casos de entrada y quien prueba conoce los resultados esperados.

## Tres frentes para empezar al mismo tiempo

| Frente elegible | Puede empezar ya | Entrega que desbloquea a otro |
|---|---|---|
| Reglas y Cardano | TECH02 → US03 → US04. Preparar contextos locales de P2 sin esperar tarjetas | Estado posterior a 300 y pruebas para 700, 701 y 900. Entregar a recargas y panel la referencia, versión y resultado |
| Aplicación y tarjetas | US01 → US02 → US05 → US06. Trabajar permisos, botón de emisión y adaptador con respuestas de ejemplo | Una tarjeta emitida habilita su carga. Una acreditación empresarial comprobada habilita la compra de 30 |
| Pantalla, cierre y prueba | TECH01, vista de US07 y cálculos de US08. Escribir casos de TECH03 y relato de TECH04 | Arranque común, pantalla con datos de P2 y resultados esperados para comparar con el proveedor |

Estos son paquetes intercambiables. Si la misma persona toma dos tareas simultáneas, ordenalas o pasá una al integrante que termine primero. El tablero de asignación parte vacío.

### Dónde entra TECH05

En [[H6 - Revisión entre socios|la revisión inicial]], decidí si hay 2 h de capacidad adicional. Con [[H9 - Cotizaciones con Minswap y NEAR Intents|H9]] y P2, los dos cotizadores pueden prepararse en paralelo. Quien tome el bloque reúne ambos resultados y acuerda la vista con US07. Reservá la revisión antes de H8. Si en H4 falta la carga empresarial, suspendé el extra y priorizá las tarjetas. Conservá las pruebas, el margen y los ensayos.

## Qué puede avanzar con ejemplos y qué debe esperar

- **Interfaz y servidor.** La vista consume `snapshot`. Puede representar «Sin tarjeta», espera, éxito y error con P2. US01 define permisos en servidor. US02 entrega `issueCard` y una referencia enmascarada. Solo la confirmación del proveedor permite declarar la tarjeta emitida.
- **Regla y carga.** US03 entrega el estado y US04 lo somete a controles sin envío. US05 puede preparar `prepare` y la previa sin red. Para aceptar US05 se cotejan la intención de US03, el espacio y la tarjeta emitida de US02. Si no hay Preprod, usar la confirmación explícita e independiente de sandbox de [[T14 - Conectar la liberación con la recarga|T14]]. Nunca disparar la carga desde un simple cálculo.
- **Dos titulares.** US02 y US05 se integran primero en Empresas. Con saldo suficiente, US06 puede avanzar a la vez que otra persona replica la emisión y la carga en Personal. La historia completa requiere su evidencia en ambos espacios.
- **Cierre y demo.** US08 prepara las cuentas con P6 y las valida con US05 y US06. US07 se acepta con el control de US04 y el cierre básico de US08. TECH03 comprueba el conjunto. TECH04 ensaya con la versión aprobada.

## Cuándo juntar las partes

| Corte | Lo que pedís ver | Si falta |
|---|---|---|
| H1 | Misma revisión, P2 acordado, app de prueba arrancando y estado de los accesos | Destrabar el entorno. Seguir con ejemplos rotulados en las partes independientes |
| H2 | Primera emisión empresarial desde el botón. Prueba local preparada en paralelo | Revisar autorización, saldo, cupo y estado de la orden. Mantener US02 abierta |
| H4 | Acreditación de 300 y estado comparable de 4.700 con 700 de cupo | Quitar Preprod opcional y personalización. Sumar apoyo al bloqueo después del control mínimo en Aiken |
| H6 | Compra de 30 verificada, segunda tarjeta y carga de 20. Tres controles del cupo sin envío | Priorizar lo que falta del circuito. Recortar el desglose avanzado de US08 |
| H8–9 | Otra persona reproduce el caso. No aparecen órdenes duplicadas ni movimientos cruzados | Usar la hora de margen para corregir. Declarar pendiente lo que no se pudo verificar |
| H9–12 | Versión congelada, respaldo depurado, tres tiempos y paquete de entrega | Presentar solo resultados demostrados. Una reproducción previa se identifica con fecha |

## Cómo evitar pisarse

Acordá las zonas de escritura de la [[Cardo - Guía de ejecución#Quién escribe y quién recibe|guía del escuadrón]]. Si dividen la aplicación, separen vista y servidor. Una persona mantiene cada adaptador y una sola integra los cambios comunes. Para modificar P2, presentar el ejemplo que falla, la modificación y los consumidores que deben repetir la prueba.

El responsable de cada entrega trae el código de historia, la versión, una prueba reproducible, el resultado observado y el siguiente bloqueo. Guardá las decisiones y asignaciones personales en un archivo privado. La bóveda puede publicarse.

## Hoja de reparto

Copiá la tabla a una nota privada. Cada fila abre el bloque con sus pasos, condiciones de cierre y prueba. Dejá asentado también quién integra los cambios comunes.

| Bloque | Minutos | Responsable | Revisa |
|---|---:|---|---|
| [[H7 - Plan de acción del MVP#TECH01 · Preparar la base común\|TECH01 · Preparar la base común]] | 45 |  |  |
| [[H7 - Plan de acción del MVP#TECH02 · Preparar Cardano y Preprod\|TECH02 · Preparar Cardano y Preprod]] | 120 |  |  |
| [[H7 - Plan de acción del MVP#US01 · Separar Personal y Empresas\|US01 · Separar Personal y Empresas]] | 60 |  |  |
| [[H7 - Plan de acción del MVP#US07 · Usar el panel de Cardo\|US07 · Usar el panel de Cardo]] | 120 |  |  |
| [[H7 - Plan de acción del MVP#US02 · Crear una tarjeta virtual\|US02 · Crear una tarjeta virtual]] | 120 |  |  |
| [[H7 - Plan de acción del MVP#US03 · Liberar presupuesto\|US03 · Liberar presupuesto]] | 90 |  |  |
| [[H7 - Plan de acción del MVP#US04 · Hacer cumplir el cupo\|US04 · Hacer cumplir el cupo]] | 90 |  |  |
| [[H7 - Plan de acción del MVP#US05 · Recargar y ver el neto\|US05 · Recargar y ver el neto]] | 60 |  |  |
| [[H7 - Plan de acción del MVP#US06 · Probar una compra\|US06 · Probar una compra]] | 30 |  |  |
| [[H7 - Plan de acción del MVP#US08 · Explicar cada saldo\|US08 · Explicar cada saldo]] | 60 |  |  |
| [[H7 - Plan de acción del MVP#TECH03 · Integrar y probar el recorrido\|TECH03 · Integrar y probar el recorrido]] | 120 |  |  |
| [[H7 - Plan de acción del MVP#TECH04 · Ensayar y entregar\|TECH04 · Ensayar y entregar]] | 120 |  |  |
| [[H7 - Plan de acción del MVP#TECH05 · Cotizar la ruta de Cardano a IziPay\|TECH05 · Cotizar la ruta de Cardano a IziPay]] | 120 |  |  |

Las primeras 12 filas suman 17 h 15 min. Incluí TECH05 solo si lo acuerdan. El total ampliado es 19 h 15 min de esfuerzo entre los tres.

## Mensaje para repartir un bloque

```text
Te paso [US o TECH] del plan H7. Tu entrega para [hora] es [resultado observable].
Arrancá con [ejemplo de P2]. Para cerrar necesitás [referencia o resultado].
Trabajá en [área acordada]. Coordiná cambios compartidos con [integración].
Avisá apenas aparezca un bloqueo. Devolvé versión, prueba y limitaciones.
[Revisor] repite el caso antes de que marquemos el bloque como hecho.
```
