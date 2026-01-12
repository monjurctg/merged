<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Service;

class ServiceSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $service1 = Service::where('slug', 'residential-design')->first();
        if (!$service1) {
            Service::create([
                'title' => 'Residential Design',
                'slug' => 'residential-design',
                'description' => 'Transform your home into a personalized sanctuary with our bespoke residential design services.',
                'icon' => 'home',
                'order' => 1,
            ]);
        }

        $service2 = Service::where('slug', 'commercial-spaces')->first();
        if (!$service2) {
            Service::create([
                'title' => 'Commercial Spaces',
                'slug' => 'commercial-spaces',
                'description' => 'Create inspiring work environments that boost productivity and reflect your brand identity.',
                'icon' => 'building',
                'order' => 2,
            ]);
        }

        $service3 = Service::where('slug', 'renovation-remodeling')->first();
        if (!$service3) {
            Service::create([
                'title' => 'Renovation & Remodeling',
                'slug' => 'renovation-remodeling',
                'description' => 'Revitalize your existing spaces with our expert renovation and remodeling solutions.',
                'icon' => 'refresh-cw',
                'order' => 3,
            ]);
        }

        $service4 = Service::where('slug', '3d-visualization')->first();
        if (!$service4) {
            Service::create([
                'title' => '3D Visualization',
                'slug' => '3d-visualization',
                'description' => 'Experience your future space before construction begins with our advanced 3D visualization services.',
                'icon' => 'eye',
                'order' => 4,
            ]);
        }
    }
}
