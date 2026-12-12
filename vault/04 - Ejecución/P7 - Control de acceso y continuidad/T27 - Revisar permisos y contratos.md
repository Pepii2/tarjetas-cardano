---
nivel: 4
tags:
- pb/tarea
estado: Pendiente
etapa: Piloto
rol: Seguridad
depende:
- T11
- T12
- T20
- T26
---

# Revisar permisos y contratos

[[T00 - Ruta de trabajo|Ejecución]] / [[P7 - Control de acceso y continuidad|Control de acceso y continuidad]] / **T27** · Piloto

Preparar la revisión externa de una versión candidata antes de exponer capital real. Evaluar cada modalidad por separado. El autor del componente no puede emitir el dictamen independiente.

**Responsable sugerido** · Seguridad

**Depende de** · [[T11 - Resolver pedidos simultáneos|Resolver pedidos simultáneos]] · [[T12 - Compartir y pausar políticas|Compartir y pausar políticas]] · [[T20 - Ensayar indisponibilidad y salida|Ensayar indisponibilidad y salida]] · [[T26 - Devolver el saldo de una tarjeta|Devolver el saldo de una tarjeta]]

**Condición adicional de Empresas** · [[T09 - Solicitar dos firmas|T09]] debe probar el umbral acumulado y las claves distintas. No condicionar la evaluación de Personal a esa extensión corporativa.

## Procedimiento

1. Fijar la versión candidata de aplicación y validador, sus parámetros, entorno y destinos permitidos. Identificar qué acciones permite cada credencial sin copiarla al informe.
2. Adjuntar las pruebas de [[P7 - Control de acceso y continuidad|P7]] por espacio. Cubrir autorización, aislamiento, destino firmado, concurrencia, reenvíos, ajustes de saldo, pausa, rescate y devolución. Separar lo simulado de lo observado en el entorno del proveedor.
3. Ingeniería prepara el paquete reproducible. Dirección coordina la revisión independiente. El revisor externo registra el alcance por línea, hallazgos, gravedad, responsable, correcciones y resultados de la repetición.

## Criterios de aceptación

- [ ] El dictamen identifica versión, alcance y pruebas faltantes. Cada hallazgo tiene impacto, corrección y repetición registrada.
- [ ] Antes de recomendar el piloto, no quedan defectos abiertos que permitan desvíos, exposición de secretos o acceso cruzado.
- [ ] El validador candidato coincide con la huella revisada. Ante un cambio relevante se revisa de nuevo el alcance afectado.

## Prueba de aceptación

| Caso | Resultado exigido |
|---|---|
| Cambiar la tarjeta después de firmar, manteniendo el mismo destino de liquidación | El control independiente detecta el cambio antes de invocar al proveedor |
| Consultar la tarjeta personal desde Empresas | Se deniega el acceso sin devolver saldo ni crear una orden |
| Repetir la recuperación personal con Cardo apagado | El titular reconstruye el rescate pactado sin usar claves de la empresa |
| En Empresas, revocar a un firmante y probar la autorización anterior | La autorización obsoleta queda invalidada donde corresponde y el respaldo conserva la vía de rescate |
| En Empresas, dividir una solicitud que cruza el umbral | T09 exige la segunda firma sin permitir exceder el tope absoluto |

## Evidencia a guardar

Entregar a T28 una referencia anonimizada por modalidad al dictamen externo, su versión y pendientes. El informe íntegro queda en el expediente privado. Si falta dictamen o evidencia esencial, registrar el bloqueo y mantener esa línea en pruebas. Un informe interno no completa la revisión externa.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T28 - Decidir si se opera con fondos|Decidir si se opera con fondos]]
