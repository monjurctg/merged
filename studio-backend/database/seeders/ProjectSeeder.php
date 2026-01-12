<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Project;

class ProjectSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $project1 = Project::where('slug', 'modern-penthouse')->first();
        if (!$project1) {
            Project::create([
                'title' => 'Modern Penthouse',
                'slug' => 'modern-penthouse',
                'description' => 'Contemporary luxury apartment with panoramic city views.',
                'category' => 'Residential',
                'location' => 'Manhattan, New York',
                'year' => 2023,
                'overview' => [
                    'Client' => 'Private Residence',
                    'Project Type' => 'Full Interior Design',
                    'Duration' => '8 months',
                    'Size' => '3,200 sq ft',
                ],
                'materials' => [
                    'Italian marble countertops',
                    'Custom oak wood flooring',
                    'Smart home automation system',
                ],
                'is_featured' => true,
                'order' => 1,
            ]);
        }

        $project2 = Project::where('slug', 'corporate-office')->first();
        if (!$project2) {
            Project::create([
                'title' => 'Corporate Office',
                'slug' => 'corporate-office',
                'description' => 'Innovative workspace design for a tech startup in downtown.',
                'category' => 'Commercial',
                'location' => 'Downtown, San Francisco',
                'year' => 2023,
                'overview' => [
                    'Client' => 'Tech Innovations Inc.',
                    'Project Type' => 'Office Design',
                    'Duration' => '6 months',
                    'Size' => '5,000 sq ft',
                ],
                'materials' => [
                    'Recycled steel fixtures',
                    'Sustainable bamboo furniture',
                    'Energy-efficient LED lighting',
                ],
                'is_featured' => true,
                'order' => 2,
            ]);
        }

        $project3 = Project::where('slug', 'boutique-hotel')->first();
        if (!$project3) {
            Project::create([
                'title' => 'Boutique Hotel',
                'slug' => 'boutique-hotel',
                'description' => 'Luxurious hospitality design with unique artistic elements.',
                'category' => 'Hospitality',
                'location' => 'SoHo, New York',
                'year' => 2022,
                'overview' => [
                    'Client' => 'Luxury Hotels Group',
                    'Project Type' => 'Hotel Interior Design',
                    'Duration' => '12 months',
                    'Size' => '15,000 sq ft',
                ],
                'materials' => [
                    'Handcrafted ceramic tiles',
                    'Custom brass fixtures',
                    'Velvet upholstery',
                ],
                'is_featured' => true,
                'order' => 3,
            ]);
        }
    }
}
