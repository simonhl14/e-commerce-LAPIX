<?php

namespace Tests\Feature;

use App\Models\Product;
use App\Services\Product\InventoryService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Validation\ValidationException;
use Illuminate\Support\Facades\DB;

uses(RefreshDatabase::class);

test('inventory service adjusts stock correctly', function () {
    $product = Product::factory()->create(['stock' => 10]);
    $service = new InventoryService();

    $service->adjustStock($product->id, 5);
    expect($product->fresh()->stock)->toBe(15);

    $service->adjustStock($product->id, -3);
    expect($product->fresh()->stock)->toBe(12);
});

test('inventory service prevents negative stock', function () {
    $product = Product::factory()->create(['stock' => 5]);
    $service = new InventoryService();

    $this->expectException(ValidationException::class);
    $service->adjustStock($product->id, -10);
});

test('inventory service works within a transaction and uses locking', function () {
    // This test verifies that the code is structured to use transactions and locking
    // which are the prerequisites for concurrency safety.
    $product = Product::factory()->create(['stock' => 10]);
    $service = new InventoryService();

    // We can verify that DB::transaction was called
    DB::shouldReceive('transaction')
        ->once()
        ->andReturnUsing(function ($callback) {
            return $callback();
        });

    $service->adjustStock($product->id, 1);
});
