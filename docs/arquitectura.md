# Arquitectura del Sistema

## Decisión Arquitectónica
El sistema se implementó siguiendo un patrón de **Monolito Modular con Separación Frontend/Backend Estricta (API Restful)**.

**Justificación:**
1. **Evitar Over-engineering:** Desarrollar microservicios separados por infraestructura resultaría en una latencia mayor y complejidades innecesarias en el mantenimiento de transacciones ACID para el flujo CRUD y actualización de Stock analizado.
2. **Desacoplamiento Visual:** El uso de una API RESTful con Laravel confiere libertad absoluta; la interfaz de usuario reside de manera agnóstica en Deno Fresh.js garantizando tiempos de carga óptimos a través de la arquitectura de *Islands*.

## Flujo del Sistema
1. **El Cliente (Fresh.js)** renderiza vía SSR (Server Side Rendering) para optimizar el SEO y luego se hidrata en "Islas" interactivas (Preact Signals).
2. Ante el disparo de mutaciones (Ej. Crear producto, Cambiar stock), **Fresh envía peticiones web seguras (fetch)**.
3. El **Backend (Laravel)** valida la estructura de datos en un primer ciclo automático (usando FormRequests). Si tiene éxito, delega los datos validados a la capa de servicios.
4. El **Servicio** maneja una transacción en la base de datos (MaríaDB), escribe el cambio con bloqueos anti-concurrencia y retorna la entidad procesada. 
5. Finalmente la **UI reacciona al estado** visualmente, ya sea confirmando e inyectando elementos DOM o revirtiendo al estado original si el servidor rechaza el evento.

## Separación de Capas
- **Capa de Presentación (Client-Side):** Islas e interactividad alojada en `/frontend/islands` y `/frontend/routes`.
- **Capa de Transporte HTTP (Controladores):** Responsables de parsear los inputs y devolver instancias estándar JSON de respuesta como `ProductController`.
- **Capa de Negocio (Service Layer):** Clases puras inyectadas (`InventoryService.php`) dedicadas exclusivamente a las transacciones de negocio críticas, desacopladas de cómo se presentan los datos.
- **Capa de Acceso y Persistencia de Datos:** Modelos de infraestructura relacional a través de Eloquent conectados al repositorio de bases de datos central.
