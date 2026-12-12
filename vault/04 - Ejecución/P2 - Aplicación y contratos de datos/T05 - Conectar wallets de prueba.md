---
nivel: 4
tags:
- pb/tarea
estado: Pendiente
etapa: Demo
rol: Integración
depende: []
---

# Conectar wallets de prueba

[[T00 - Ruta de trabajo|Ejecución]] / [[P2 - Aplicación y contratos de datos|Aplicación y contratos de datos]] / **T05** · Demo

Definir durante la primera hora qué se puede demostrar en Preprod y qué se evaluará localmente.

**Responsable sugerido** · Integración

**Depende de** · Se puede iniciar en paralelo.

## Procedimiento

Ingeniería A comprueba acceso a Aiken, una wallet de prueba, un SDK conocido y lectura de Preprod. Registrar activo, escala y tADA para mínimos, comisiones y colateral. Usar claves de prueba independientes para los titulares. Al mismo tiempo B y Producto arrancan con los datos de [[P2 - Aplicación y contratos de datos|P2]].

## Criterios de aceptación

- [ ] Antes de firmar se identifican Preprod, activo y destino. Cancelar no crea una salida ni una orden.
- [ ] Si falta red o wallet, A entrega a T06 los contextos de prueba locales. Si falta Aiken, informar que solo queda el prototipo.

## Prueba de aceptación

Con acceso de prueba, firmar una transferencia mínima y localizar su salida en Preprod. Cancelar una segunda solicitud y comprobar que no se ejecutó. Sin acceso, ejecutar una prueba local del validador si existe y registrar que la verificación de wallet sigue pendiente.

## Evidencia a guardar

Versiones, modo de trabajo acordado, referencia pública si existe y pendientes del entorno. Excluir material de firma.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T06 - Distribuir la tesorería de prueba|Distribuir la tesorería de prueba]]
