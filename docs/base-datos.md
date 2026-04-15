# Base de datos (MariaDB)

## Diseño de la Tabla `products`
El diseño general del repositorio del catálogo reside sobre una tabla dedicada. Su esqueleto garantiza un almacenamiento de estado robusto y óptimo para búsqueda en tiendas E-Commerce.

| Campo | Tipo SQL | Descripción / Integridad |
|---------|------|--------|
| `id` | BIGINT UNSIGNED | Referenciador secuencial. Clave Primaria. |
| `name` | VARCHAR(255) | Título referencial del producto físico (NOT NULL). |
| `description` | TEXT | Información detallada comercial opcional. |
| `price` | DECIMAL(10, 2) | Costo referencial fijado con formato de dos colas. |
| `stock` | INT | Contador numérico atómico de piezas remanentes (Predeterminado 0). |
| `created_at` | TIMESTAMP | Mantenimiento para auditoría de creación. |
| `updated_at` | TIMESTAMP | Mantenimiento para última edición del registro. |

## Índices
Se han implementando dos índices de capa media:
- `idx_products_name`: Se indiza algorítmicamente la constante alfanumérica de los títulos acelerando las búsquedas orgánicas (`LIKE`) en frontales visuales en tiempo real.
- `idx_products_stock`: Mejora drástica para particionar listas del catálogo como "Productos Activos" vs "Productos Agotados" si en algún momento se implementan reglas WHERE de filtrado al stock actual.

## Reglas de Integridad
Basándonos sobre el esquema transaccional `InnoDB`, la consistencia principal se garantiza desde nuestro propio backend bloqueante. Aunque sería prudente agregar `Checks` primitivos sobre el stock, delegar la lógica de negocio al proveedor de ORM (Bloqueando o enviando una Excepción desde Laravel si el `$stock < 0`) genera un control de la interfaz visual inigualable con mensajes humanos y controlados a los clientes. 

Bajo la base actual el stock no puede ser negativo por diseño estructural.
