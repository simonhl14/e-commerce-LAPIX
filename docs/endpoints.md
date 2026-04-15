# Endpoints Doc (API REST)

Control de documentación base de la API corriendo predeterminadamente a través de local o servidor en los *Routs* internos. URL base: `http://localhost:8000/api`

## Obtener Listado (Lectura)
- **Método**: `GET`
- **Ruta Paginada**: `/products`
- **Descripción**: Estructura de indexación. Devuelve un Array Paginado JSON.
- **Response `200` (Ejemplo)**:
```json
{
  "current_page": 1,
  "data": [
    {
      "id": 1,
      "name": "Laptop Pro",
      "price": "1499.00",
      "stock": 10
    }
  ]
}
```

## Crear Producto Nuevo
- **Método**: `POST`
- **URL**: `/products`
- **Body JSON de Envío**:
```json
{
  "name": "Mouse Inalámbrico",
  "price": 29.90,
  "stock": 50,
  "description": "Ergonómico, de 10k DPI."
}
```
- **Response**: Devuelve un `201 Created` - Carga final generada en DB del Objeto.

## Actualizar Metadatos (Sin Stock)
- **Método**: `PUT / PATCH`
- **URL**: `/products/{id}`
- **Body (Cambio dinámico)**: `{ "price": 49.99 }`
- **Response**: Devuelve estado `200 OK`

## Eliminar
- **Método**: `DELETE`
- **URL**: `/products/{id}`
- **Response**: Devuelve código `204 No Content` asumiendo la eliminación íntegra.

## Ajustar el Stock (Mutador Concurrente y Bloqueante)
El endpoint central aislado para transacciones controladas en la infraestructura del Backend E-commerce.
- **Método**: `PATCH`
- **URL**: `/products/{id}/stock`
- **Body**: 
```json
{ "quantity_change": -1 } 
```
*(Nota operativa: Entregar valores negativos decrementan desde la rama base, y positivos suman de regreso el stock al inventario general. El controlador transige eso de forma automática).*
- **Respuestas Posibles**: 
  - Status `200 OK`
  - Fallo lógico o concurrencia `422 Unprocessable` o Excepción por `Stock insuficiente`.
