<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\BlogPost;
use Carbon\Carbon;

class BlogPostSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $post1 = BlogPost::where('slug', '10-timeless-design-trends-2024')->first();
        if (!$post1) {
            BlogPost::create([
                'title' => '10 Timeless Design Trends for 2024',
                'slug' => '10-timeless-design-trends-2024',
                'excerpt' => 'Discover the enduring design elements that continue to shape modern interiors and will remain relevant for years to come.',
                'content' => 'Full blog post content would go here...',
                'category' => 'Design Trends',
                'author' => 'Alexandra Morgan',
                'image' => null,
                'is_published' => true,
                'published_at' => Carbon::now()->subDays(10),
            ]);
        }

        $post2 = BlogPost::where('slug', 'psychology-of-color-interior-design')->first();
        if (!$post2) {
            BlogPost::create([
                'title' => 'The Psychology of Color in Interior Design',
                'slug' => 'psychology-of-color-interior-design',
                'excerpt' => 'How color choices can influence mood, behavior, and the overall atmosphere of your living or working space.',
                'content' => 'Full blog post content would go here...',
                'category' => 'Design Theory',
                'author' => 'James Richardson',
                'image' => null,
                'is_published' => true,
                'published_at' => Carbon::now()->subDays(5),
            ]);
        }

        $post3 = BlogPost::where('slug', 'sustainable-luxury-eco-friendly-design')->first();
        if (!$post3) {
            BlogPost::create([
                'title' => 'Sustainable Luxury: Eco-Friendly Design Solutions',
                'slug' => 'sustainable-luxury-eco-friendly-design',
                'excerpt' => 'Explore how sustainable practices can be seamlessly integrated into high-end interior design without compromising on style.',
                'content' => 'Full blog post content would go here...',
                'category' => 'Sustainability',
                'author' => 'Sophia Chen',
                'image' => null,
                'is_published' => true,
                'published_at' => Carbon::now()->subDays(2),
            ]);
        }
    }
}
