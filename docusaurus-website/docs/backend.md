# Backend (Laravel)

## Estructura Laravel
Toda la lógica de red principal, enrutamiento, servicios HTTP y base de datos viven sobre Laravel 11. 

## Modelos
Se definió el modelo Eloquent `Product` el cual actúa como Object Relational Mapper. Éste encapsula sus variables *asignables en masa* de forma blindada (`$fillables`: name, description, price, stock) previniendo vulnerabilidades y forzando el tipado interno para mayor limpieza (`$casts`).

## Controladores
El controlador enruta y delega:
`ProductController`: Aglomera los verbos REST clásicos e inyecta la capa de Servicio. Su sola finalidad es invocar comportamientos y envolverlos dentro de `JsonResponse`.

## Rutas
Utilizando `routes/api.php`, invocamos `Route::apiResource` para exponer dinámicamente y con una sola línea de código el estándar general (GET, POST, PUT, DELETE). Adicionalmente, añadimos el verbo de mutación aislado: un endpoint paramétrico `PATCH /api/products/{id}/stock`.

## Validaciones
Todo *Payload* detectado es analizado contra validación estricta vía **FormRequests** (como `StoreProductRequest` o `UpdateStockRequest`). Internamente se aplican reglas como `required|numeric|min:0` anulando peticiones desfasadas antes que inyecten lógica del controlador principal.

## Manejo de errores
Laravel reacciona limpiamente a las excepciones del framework (como un `ValidationException` en FormRequests regresando siempre el error `422`). Como medida de redundancia lógica, nuestro manejador de concurrencia también dispara una Excepción Controlada si un stock queda por debajo de 0, abortando directamente a nivel del motor en MaríaDB de forma segura.

## Manejo de Concurrencia (Crítico)

El desafío principal del manejo de inventario es el instante preciso de carga simultánea. Para evitar condiciones de carrera ("Race Conditions"), implementamos **Pessimistic Locking**.
- Consiste en un Bloqueo directo en fila bajo comando interno SQL: `SELECT ... FOR UPDATE`.
- Toda otra llamada asíncrona deberá esperar como en una cola obligatoria hasta que la sesión principal libere la fila o haga commit.

### Ejemplo de código real integrado:
```php
<?php
namespace App\Services\Product;

use App\Models\Product;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class InventoryService
{
    /**
     * Incrementa o reduce el stock con bloqueo pesimista contra concurrencia.
     */
    public function adjustStock(int $productId, int $quantityChange): Product
    {
        return DB::transaction(function () use ($productId, $quantityChange) {
            // Se invoca un Select "For Update" que secuestra la fila momentáneamente.
            $product = Product::lockForUpdate()->findOrFail($productId);

            $newStock = $product->stock + $quantityChange;

            // Integridad del modelo de dominio manual
            if ($newStock < 0) {
                throw ValidationException::withMessages([
                    'stock' => ["Stock insuficiente. Unidades disponibles: {$product->stock}"],
                ]);
            }

            $product->stock = $newStock;
            $product->save();

            // Automáticamente desencadena el DB::commit y la cola se reactiva.
            return $product;
        });
    }
}
```
