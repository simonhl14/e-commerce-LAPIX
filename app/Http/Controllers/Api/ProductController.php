<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Http\Requests\StoreProductRequest;
use App\Http\Requests\UpdateProductRequest;
use App\Http\Requests\UpdateStockRequest;
use App\Services\Product\InventoryService;
use Illuminate\Http\JsonResponse;

class ProductController extends Controller
{
    private InventoryService $inventoryService;

    public function __construct(InventoryService $inventoryService)
    {
        $this->inventoryService = $inventoryService;
    }

    /**
     * Display a listing of the products.
     */
    public function index(): JsonResponse
    {
        $products = Product::orderBy('created_at', 'desc')->paginate(10);
        return response()->json($products);
    }

    /**
     * Store a newly created product in storage.
     */
    public function store(StoreProductRequest $request): JsonResponse
    {
        $product = Product::create($request->validated());
        return response()->json($product, 201);
    }

    /**
     * Display the specified product.
     */
    public function show(Product $product): JsonResponse
    {
        return response()->json($product);
    }

    /**
     * Update the specified product in storage.
     */
    public function update(UpdateProductRequest $request, Product $product): JsonResponse
    {
        $product->update($request->validated());
        return response()->json($product);
    }

    /**
     * Remove the specified product from storage.
     */
    public function destroy(Product $product): JsonResponse
    {
        $product->delete();
        return response()->json(null, 204);
    }

    /**
     * Safely update the stock for a specified product using the Inventory Service.
     */
    public function updateStock(UpdateStockRequest $request, $id): JsonResponse
    {
        // Using pessimistic locking to safely manipulate the stock
        $product = $this->inventoryService->adjustStock(
            (int) $id,
            $request->validated('quantity_change')
        );

        return response()->json($product);
    }
}
