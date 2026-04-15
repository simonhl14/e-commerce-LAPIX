# Escalabilidad y Mejoras Futuras

Aunque el ecosistema actual funciona de forma excelente dentro de sus propios dominios atómicos controlados del módulo, para el paso hacia implementaciones Enterprise con decenas de miles de visitas por hora o requerimientos técnicos de alto rango, proponemos estos tres ejes principales de mejoría:

## 1. Integridad de Históricos (Soft-Deletes & Eventos)
- **Log de Movimiento Contable (Event Sourcing)**: Adición requerida a futuro de un Log Transaccional paralelo ("`inventory_movements`"). Se trata de una macro tabla paralela inmutable; su trabajo sería guardar información post-ejecución del `InventoryService`, respondiendo "Quién o por qué se añadieron 5 mil unidades al stock de TV". En el ámbito bancario / ecommerce, auditar un registro no receloso lo es todo.
- **Implementar de forma general Soft-Deletes**: Actualmente los productos sufren eliminación estricta vía DELETE del ORM Eloquent. Resultaría útil para empresas con historiales inyectar el formato Soft-delete a las migraciones para inhabilitar productos a nivel `whereNull()` y no perder consistencias de compras realizadas tres años atrás vinculando a un producto ya no producido físicamente.

## 2. Aceleración Cruda y Cacheos In-Memory 
- **Escala del Lector Principal (Redis)**: Para catálogos grandes, las consultas generales tipo *Read And Search* pueden verse severamente retrasadas en conexiones directas. Introducir un bloque asíncrono con base NoSql y *Cache-tags in-memory* (ej. REDIS) a la ruta General API GET mitigaría todos estos inconvenientes sin romper reglas de consistencia de actualización POST o PUT.

## 3. Disparadores / Listeners asíncronos (Queues)
En E-Commerces las acciones deben delegarse progresivamente a Jobs Paralelos para no abrumar al comprador online que cliqueó la web de Checkout con tiempos lerdos:
- Ejemplos prácticos como generar una orden de factura electrónica en Mailer o enviar alertas automatizadas a Proveedores del producto de que el mismo cayó a existencias CERO en su `Pessimistic DB lock` no deberían ir en la red central, si no ser delegadas a colas tipo Redis `Jobs and Workers`. 

## 4. Distribución Geográfica (Frontend Edge)
De momento Deno está funcionando SSR atado y embebido a un Host; con plataformas estáticas periféricas el mismo podría hospedarse en *Deno Deploy*, *Vercel*, o Node Caches enviando el render por ubicaciones Geográficas físicas al cliente pervirtiendo la sensación milimétrica de inmediatez frente al servicio finalizado.
