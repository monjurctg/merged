<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Testimonial;

class TestimonialSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $testimonial1 = Testimonial::where('name', 'Sarah Johnson')->first();
        if (!$testimonial1) {
            Testimonial::create([
                'name' => 'Sarah Johnson',
                'role' => 'Homeowner',
                'company' => 'Manhattan Residence',
                'content' => 'The team at Luxe Design transformed our outdated apartment into a modern masterpiece. Their attention to detail and creative vision exceeded all expectations.',
                'avatar' => null,
                'rating' => 5,
                'is_featured' => true,
            ]);
        }

        $testimonial2 = Testimonial::where('name', 'Michael Chen')->first();
        if (!$testimonial2) {
            Testimonial::create([
                'name' => 'Michael Chen',
                'role' => 'CEO',
                'company' => 'Tech Innovations Inc.',
                'content' => 'Our new office space has dramatically improved employee satisfaction and productivity. The design perfectly reflects our company culture.',
                'avatar' => null,
                'rating' => 5,
                'is_featured' => true,
            ]);
        }

        $testimonial3 = Testimonial::where('name', 'Emma Rodriguez')->first();
        if (!$testimonial3) {
            Testimonial::create([
                'name' => 'Emma Rodriguez',
                'role' => 'Hotel Owner',
                'company' => 'Boutique Hotels Group',
                'content' => 'Working with Luxe Design on our hotel renovation was a game-changer. The attention to detail and creative solutions elevated our guest experience.',
                'avatar' => null,
                'rating' => 5,
                'is_featured' => true,
            ]);
        }
    }
}
