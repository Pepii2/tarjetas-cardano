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

Construir y firmar una operación sin custodiar claves de los usuarios.

**Responsable sugerido** · Integración

**Depende de** · Se puede iniciar en paralelo.

## Procedimiento

Elegir una wallet CIP-30, un SDK y un indexador para Preprod. Preparar fondos de prueba, ADA para gastos y dos firmantes independientes. Registrar la identidad del activo y rechazar redes inesperadas.

## Criterios de aceptación

- [ ] Se muestran red, activo y dirección de prueba antes de firmar.
- [ ] Cancelar la firma deja la partida anterior intacta.

## Prueba de aceptación

Firmar una transferencia mínima de prueba y localizar su salida en el explorador de Preprod. Repetir cancelando antes de enviar y comprobar que no aparece otra salida.

## Evidencia a guardar

Versiones utilizadas, referencia pública de prueba y captura sin secretos.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T06 - Distribuir la tesorería de prueba|Distribuir la tesorería de prueba]]
