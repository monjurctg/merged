<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;

class TestRolesCommand extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'app:test-roles';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Test roles and permissions functionality';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info('Testing roles and permissions...');

        // Create a test user
        $user = User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => bcrypt('password123'),
        ]);

        $this->info('Created test user: ' . $user->email);

        // Create a test role
        $role = Role::firstOrCreate(['name' => 'test-role', 'guard_name' => 'web']);
        $this->info('Created test role: ' . $role->name);

        // Create a test permission
        $permission = Permission::firstOrCreate(['name' => 'test-permission', 'guard_name' => 'web']);
        $this->info('Created test permission: ' . $permission->name);

        // Assign permission to role
        $role->givePermissionTo($permission);
        $this->info('Assigned permission to role');

        // Assign role to user
        $user->assignRole($role);
        $this->info('Assigned role to user');

        // Test the permissions
        if ($user->can('test-permission')) {
            $this->info('✓ User has the test permission');
        } else {
            $this->error('✗ User does not have the test permission');
        }

        if ($user->hasRole('test-role')) {
            $this->info('✓ User has the test role');
        } else {
            $this->error('✗ User does not have the test role');
        }

        // Test user type methods
        $this->info('User primary role: ' . $user->getPrimaryRole());

        // Clean up
        $user->delete();
        $role->delete();
        $permission->delete();

        $this->info('Test completed successfully!');
    }
}