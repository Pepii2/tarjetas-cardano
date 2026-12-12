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

Obtener una revisión independiente antes de exponer capital real.

**Responsable sugerido** · Seguridad

**Depende de** · [[T11 - Resolver pedidos simultáneos|Resolver pedidos simultáneos]] · [[T12 - Compartir y pausar políticas|Compartir y pausar políticas]] · [[T20 - Ensayar indisponibilidad y salida|Ensayar indisponibilidad y salida]] · [[T26 - Devolver el saldo de una tarjeta|Devolver el saldo de una tarjeta]]

## Procedimiento

Congelar la versión candidata, inventariar direcciones permitidas y verificar scripts, gobernanza, acceso por empresa, datos de tarjeta y recuperación. Entregar al revisor los casos documentados y el entorno reproducible.

## Criterios de aceptación

- [ ] Cada hallazgo identifica versión, impacto, corrección y repetición de prueba.
- [ ] No quedan defectos abiertos que permitan desvío de fondos o exposición de secretos.

## Prueba de aceptación

Repetir con la versión revisada las pruebas de destino, autorización, concurrencia, firma inválida y rescate. Comparar el hash del validador revisado con el candidato a desplegar.

## Evidencia a guardar

Informe firmado o decisión documentada de mantener únicamente el entorno de pruebas.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T28 - Decidir si se opera con fondos|Decidir si se opera con fondos]]
