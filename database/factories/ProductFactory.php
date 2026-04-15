<?php

namespace Database\Factories;

use App\Models\Product;
use Illuminate\Database\Eloquent\Factories\Factory;

class ProductFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var string
     */
    protected $model = Product::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        // Arrays of tech-related words to make realistic dummy data
        $adjectives = ['Pro', 'Max', 'Ultra', 'Lite', 'Gaming', 'Wireless', 'Smart'];
        $devices = ['Laptop', 'Smartphone', 'Tablet', 'Monitor', 'Keyboard', 'Mouse', 'Headphones'];
        
        $name = $this->faker->randomElement($devices) . ' ' . $this->faker->word() . ' ' . $this->faker->randomElement($adjectives);

        return [
            'name' => ucwords($name),
            'description' => $this->faker->paragraph(),
            'price' => $this->faker->randomFloat(2, 19, 2000), // Random price from 19.00 to 2000.00
            'stock' => $this->faker->numberBetween(0, 50),
        ];
    }
}
