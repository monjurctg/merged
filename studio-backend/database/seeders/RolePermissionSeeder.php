<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class RolePermissionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Reset cached roles and permissions
        app()[\Spatie\Permission\PermissionRegistrar::class]->forgetCachedPermissions();

        // Create Permissions
        $permissions = [
            'manage projects',
            'manage services',
            'manage team',
            'manage testimonials',
            'manage blog',
            'manage contacts',
            'manage settings',
            'view dashboard',
        ];

        foreach ($permissions as $permission) {
            Permission::create(['name' => $permission]);
        }

        // Create Roles and Assign Permissions

        // Admin Role - All permissions
        $adminRole = Role::create(['name' => 'admin']);
        $adminRole->givePermissionTo(Permission::all());

        // Editor Role - Content management permissions
        $editorRole = Role::create(['name' => 'editor']);
        $editorRole->givePermissionTo([
            'manage projects',
            'manage services',
            'manage testimonials',
            'manage blog',
            'view dashboard',
        ]);

        // Additional Roles from UserSeeder
        $designerRole = Role::create(['name' => 'designer']);
        $designerRole->givePermissionTo(['view dashboard', 'manage projects']);

        $managerRole = Role::create(['name' => 'manager']);
        $managerRole->givePermissionTo(['view dashboard', 'manage projects', 'manage team']);

        $clientRole = Role::create(['name' => 'client']);
        // Clients might not have backend dashboard access, or limited access

        // User Role - Basic permissions (if any)
        $userRole = Role::create(['name' => 'user']);
        // $userRole->givePermissionTo([]);

        // Create Default Admin User
        $adminUser = User::firstOrCreate(
            ['email' => 'admin@example.com'],
            [
                'name' => 'Super Admin',
                'password' => Hash::make('password'), // Change this in production!
            ]
        );

        $adminUser->assignRole($adminRole);

        $this->command->info('Roles and Permissions seeded successfully!');
        $this->command->info('Admin User created: admin@example.com / password');
    }
}