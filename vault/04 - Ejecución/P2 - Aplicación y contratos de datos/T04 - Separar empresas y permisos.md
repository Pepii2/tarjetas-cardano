---
nivel: 4
tags:
- pb/tarea
estado: Pendiente
etapa: Demo
rol: Backend
depende: []
---

# Separar empresas y permisos

[[T00 - Ruta de trabajo|Ejecución]] / [[P2 - Aplicación y contratos de datos|Aplicación y contratos de datos]] / **T04** · Demo

Separar el espacio personal de Sofía de su rol de aprobadora en la agencia. Un colaborador solo puede solicitar dentro de la agencia.

**Responsable sugerido** · Backend

**Depende de** · Se puede iniciar en paralelo.

## Procedimiento

Ingeniería B prepara sesiones ficticias y tarjetas opacas con los casos de [[P2 - Aplicación y contratos de datos|P2]]. Resolver en servidor la relación entre actor, espacio activo, presupuesto, permiso y tarjeta antes de consultar o registrar una orden. En el cambio de espacio descartar respuestas pendientes del contexto anterior.

## Criterios de aceptación

- [ ] Sofía ve sus suscripciones en Personal y la campaña en Empresas. El colaborador no puede aprobar ni consultar Personal.
- [ ] Usar la tarjeta p01 desde Empresas o la e01 desde Personal no revela saldos ni inicia recargas.

## Prueba de aceptación

Con ambas sesiones abiertas solicitar una operación válida, cambiar de perfil y repetir con referencias cruzadas. Verificar acceso denegado, cero órdenes nuevas y cero llamadas al emisor para los intentos cruzados. Una respuesta tardía de Personal no debe aparecer en Empresas.

## Evidencia a guardar

Matriz de permisos por sesión y conteos de órdenes antes y después. El selector de demostración no acredita autenticación de producción.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T09 - Solicitar dos firmas|Solicitar dos firmas]] · [[T13 - Emitir una tarjeta en sandbox|Emitir una tarjeta en sandbox]]
