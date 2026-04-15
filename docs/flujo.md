# Flujo del Integración Backend y Frontend

## Flujo General (Arquitectura HTTP)
1. **Punto Inicial**: Usuario entra a la web de la tienda en puerto Frontend (Fresh.js `localhost:3000`).
2. El componente **servidor en Deno** ejecuta un GET al host Backend y carga o escupe estática la grilla pre-procesada de productos (SSR).
3. **Punto de Quiebre Interactivo**: Usuario dentro del tablero envía nuevo inventario (Click al formulario).
4. El navegador y el **Frontend Island captan el Submit**, frenando el comportamiento por defecto (event.preventDefault()) e inyectan las credenciales asíncronamente con un `.fetch()` nativo.
5. Llega a **Laravel** sobre `http://localhost:8000`. Recibe autorización, se formatea si es legal, y desciende a nivel de base de datos MaríaDB.
6. Una vez la API de Laravel completa mediante modelo relacional o dispara errores predeterminados, la promesa de red es concluida. El JS reactiva (Signal re-render) modificando específicamente esa ficha o fila en cliente.

## Flujo Detallado Interno: Actualización Bloqueante de Stock
Aquí sucede la magia para evitar los comunes colapsos E-commerce de "Robo Simultáneo" cuando las ventas acaparan o entran con sub milisegundos de delay. 

### El Escenario Asíncrono
`Usuario Cajero A` y `Usuario Cajero B` clickean `-1` dentro del entorno al mismo tiempo, sobre una Fila de producto "Macbook PRO", de la cual lamentablemente **sólo queda 1**.

#### Resolución a la carrera de transacciones (Pessimistic DB Lock):
1. Laravel intercepta ambos y desciende al Handler de Servicio.
2. Comienza la transacción atómica: **DB Driver Sql -> START TRANSACTION**.
3. **Cajero A entra primero:** Se envía query `SELECT * FROM products WHERE id = x FOR UPDATE`. A la fila de esa ID de base de datos ahora le pertenece internamente la sesión A. Otras consultas y updates son paralizadas por el motor.
4. **Cajero B entra instantes después:** Intenta realizar su UPDATE internamente; pero MaríaDB bloquea su lectura general y lo deja **PENDIENTE**, en cola.
5. Cajero A chequea a salvo: ("Queda 1. Restarle uno. Residuos: 0"). Escribe su update a DB y envía `COMMIT`. Recibe Respuesta final Web de EXITOSA Venta.
6. Cajero B abandona su cola al liberar A. MariaDB lee ahora y comprueba para la sesión B: Residuos: 0. ¡Se intenta restar! (`0 - 1 = -1`). Arroja falla interna manual `ValidationException "Stock Insuficiente"`.
7. Laravel atrapa el aborto de transacción del usuario B, no se escribe absolutamente nada, y su UI Frontend se pinta de rojo. Todo ha ocurrido de manera imperceptible en 20ms de ejecución de red, eliminando el fallo transaccional por siempre.
