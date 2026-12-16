<?php

namespace Demo\Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class FirewallLogFactory extends Factory
{
    public function definition(): array
    {
        $path = fake()->randomElement([
            '/login',
            '/download?file=../../etc/passwd',
            '/products?id=1+OR+1=1',
        ]);

        return [
            'url' => rtrim((string) config('app.url'), '/').$path,
            'method' => fake()->randomElement(['GET', 'POST']),
        ];
    }
}
