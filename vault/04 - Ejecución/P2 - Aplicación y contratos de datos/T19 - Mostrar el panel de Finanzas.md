---
nivel: 4
tags:
- pb/tarea
estado: Pendiente
etapa: Demo
rol: Producto
depende:
- T08
- T17
---

# Mostrar el panel de Finanzas

[[T00 - Ruta de trabajo|Ejecución]] / [[P2 - Aplicación y contratos de datos|Aplicación y contratos de datos]] / **T19** · Demo

Una sola vista debe permitir a Sofía seguir sus suscripciones y aprobar una campaña sin mezclar el dinero de ambos espacios.

**Responsable sugerido** · Producto

**Depende de** · [[T08 - Aplicar el cupo semanal|Aplicar el cupo semanal]] · [[T17 - Cerrar el libro de Marketing|Cerrar el libro de Marketing]]

## Procedimiento

B y Producto empiezan con `snapshot` de [[P2 - Aplicación y contratos de datos|P2]] sin esperar la integración. Mostrar el selector «Personal · Mis suscripciones» y «Empresas · Campaña», titular, tarjeta enmascarada, período UTC y hora local, saldo en partida, cupo, tránsito y saldo de tarjeta. Antes de aprobar, exponer bruto, cargos y neto estimado si se conocen. Después usar solo resultados observados. Para cerrar la ficha conectar T08 y T17.

En cada espacio empezar sin tarjeta. Mostrar **Crear tarjeta**, progreso, consulta de emisión pendiente y tarjeta emitida según [[T13 - Emitir una tarjeta en sandbox|T13]]. Si ya existe, recuperar su estado sin volver a crearla. Una tarjeta pendiente no permite cargar. Después de la compra de prueba, releer historial y saldo.

## Criterios de aceptación

- [ ] Personal muestra 60 al inicio y 40 de cupo tras liberar 20. El ejemplo con costo 1 avisa que falta 1 para la renovación prevista de 20. Nunca registra esa previsión como compra.
- [ ] Empresas identifica al solicitante y muestra 4.700 en la partida y 700 de cupo. Pedir 900 excede el cupo por 200. El rechazo no borra la recarga empresarial ya acreditada.
- [ ] En cada perfil se identifican origen de la prueba, entorno de tarjeta y conversión simulada. Una diferencia de 1 se mantiene visible y el estado incierto ofrece revisión sin segundo envío.

## Prueba de aceptación

Recorrer vacío, espera, éxito, rechazo y revisión en ambos espacios. Volver a Personal con una respuesta tardía de la agencia y confirmar que se conserva el estado personal. Pedir a un observador que distinga cupo, saldo neto y próxima acción.

## Evidencia a guardar

Dos capturas depuradas, resultado del control cruzado y respuestas del observador para T29.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T29 - Ensayar Personal y Empresas|Ensayar Personal y Empresas]]
