<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Spatie\Permission\Models\Role;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create admin user
        $admin = User::where('email', 'admin@luxedesignstudio.com')->first();
        if (!$admin) {
            $admin = User::factory()->create([
                'name' => 'Admin User',
                'email' => 'admin@luxedesignstudio.com',
                'password' => bcrypt('password123'),
            ]);
        }
        $admin->assignRole('admin');

        // Create designer user
        $designer = User::where('email', 'designer@luxedesignstudio.com')->first();
        if (!$designer) {
            $designer = User::factory()->create([
                'name' => 'Designer User',
                'email' => 'designer@luxedesignstudio.com',
                'password' => bcrypt('password123'),
            ]);
        }
        $designer->assignRole('designer');

        // Create manager user
        $manager = User::where('email', 'manager@luxedesignstudio.com')->first();
        if (!$manager) {
            $manager = User::factory()->create([
                'name' => 'Manager User',
                'email' => 'manager@luxedesignstudio.com',
                'password' => bcrypt('password123'),
            ]);
        }
        $manager->assignRole('manager');

        // Create client user
        $client = User::where('email', 'client@luxedesignstudio.com')->first();
        if (!$client) {
            $client = User::factory()->create([
                'name' => 'Client User',
                'email' => 'client@luxedesignstudio.com',
                'password' => bcrypt('password123'),
            ]);
        }
        $client->assignRole('client');

        // Create additional users for testing
        User::factory(10)->create()->each(function ($user) {
            // Assign random roles to additional users
            $roles = ['designer', 'client', 'manager'];
            $randomRole = $roles[array_rand($roles)];
            $user->assignRole($randomRole);
        });
    }
}