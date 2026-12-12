---
nivel: 4
tags:
- cardo/tarea
estado: Pendiente
etapa: Demo
rol: Integración
depende:
- T19
---

# Ensayar Personal y Empresas

[[T00 - Ruta de trabajo|Ejecución]] / [[P8 - Ensayo del hackatón y piloto|Ensayo del hackatón y piloto]] / **T29** · Demo

Probar el recorrido completo del [[Cardo - Plan técnico|plan técnico]] con la misma versión de la aplicación en ambos espacios.

**Responsable sugerido** · Integración. Ingeniería B opera la demo, A entrega la evidencia del evaluador y el fundador verifica el relato.

**Depende de** · [[T19 - Mostrar el panel de Finanzas|T19 · Panel de Finanzas]]

## Procedimiento

Producto prepara el recorrido con los casos de [[P2 - Aplicación y contratos de datos|P2]] mientras se construye el panel. Para la aceptación usar la versión integrada de T19. Sofía es titular de Personal y aprobadora en la agencia. El colaborador solo solicita.

1. Abrir Empresas sin tarjeta. Tocar «Crear tarjeta» desde Cardo y verificar el estado emitido en IziPay Sandbox. Confirmar 300 de 5.000 con tope semanal 1.000. Verificar la acreditación con su importe neto.
2. Hacer la compra de prueba de 30 en Empresas con saldo suficiente. Consultar en el historial el movimiento exitoso y volver a abrir la página. Verificar que se conserva el mismo saldo y que no se repitieron emisión, carga ni compra.
3. Sobre el remanente de 4.700, presentar el rechazo de 900 y comparar en el evaluador los controles de 700 y 701 de [[T08 - Aplicar el cupo semanal|T08]]. No ejecutar retiros adicionales. Comprobar que siguen disponibles 700 de cupo.
4. Cambiar a Personal. Crear desde Cardo otra tarjeta de prueba y cargar 20 de 60. Verificar el saldo para renovar por 20, sin efectuar la compra. Intentar una referencia cruzada y releer la confirmación original. Ninguna orden nueva. Los ensayos previos conservan sus datos.

## Criterios de aceptación

- [ ] Se parte de dos espacios sin tarjeta y se verifica una emisión por espacio desde la interfaz, dos recargas acreditadas y una compra exitosa en el historial de sandbox. El simulador solo permite practicar, sin aprobar esta prueba.

- [ ] Personal conserva 40 de partida y cupo. En el simulador se acreditan 19 tras 1 de cargo y se avisa que falta 1 para renovar. En sandbox comparar con el neto observado.
- [ ] No hay órdenes cruzadas. Se conserva una recarga por perfil y una compra empresarial. En la simulación quedan 264 disponibles en tarjeta tras los 6 de cargo y los 30 de compra.
- [ ] El evaluador externo distingue 700 válidos de 701 y 900 inválidos por cupo. Si solo hay prototipo, registrar que esta prueba sigue pendiente.
- [ ] Cada pantalla distingue Preprod, evaluación Aiken local o prototipo, tarjeta sandbox o simulador y **Conversión simulada**. Una captura previa lleva fecha y rótulo de reproducción.

## Prueba de aceptación

Pedirle a una persona que no armó la escena que pruebe el flujo. Distinguir el ensayo desde cero de la repetición con tarjetas existentes. Releer historial y saldo y contrastar con [[P6 - Libro contable y conciliación|P6]]. No reenviar movimientos para ensayar. Si se usa una grabación, indicar fecha y modo.

## Evidencia a guardar

Entregar a T22 dos cierres separados, resultado del evaluador, referencias de red si existen y capturas enmascaradas. El observador debe poder explicar de quién es cada saldo, por qué faltan 200 de cupo y qué se simuló.

> [!todo]- Registro de ejecución
> - Fecha y responsable
> - Entorno y versión
> - Resultado observado
> - Referencia sin datos sensibles
> - Desvíos o próximos pasos

**Habilita** · [[T22 - Ensayar los tres minutos|Ensayar los tres minutos]]
