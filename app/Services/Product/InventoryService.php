<?php

namespace App\Services\Product;

use App\Models\Product;
use Illuminate\Support\Facades\DB;
use Exception;
use Illuminate\Validation\ValidationException;

class InventoryService
{
    /**
     * Adjust the stock of a product safely using Pessimistic Locking.
     *
     * @param int $productId
     * @param int $quantityChange Can be positive (add stock) or negative (reduce stock)
     * @return Product
     * @throws ValidationException
     */
    public function adjustStock(int $productId, int $quantityChange): Product
    {
        return DB::transaction(function () use ($productId, $quantityChange) {
            // Pessimistic Locking (SELECT ... FOR UPDATE)
            // This prevents race conditions when updating stock concurrently.
            $product = Product::lockForUpdate()->findOrFail($productId);

            $newStock = $product->stock + $quantityChange;

            if ($newStock < 0) {
                throw ValidationException::withMessages([
                    'stock' => ["Stock insuficiente. Unidades disponibles: {$product->stock}"],
                ]);
            }

            $product->stock = $newStock;
            $product->save();

            return $product;
        });
    }
}
