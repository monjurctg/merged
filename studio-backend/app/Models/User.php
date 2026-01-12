<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use App\Enums\UserType;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Spatie\Permission\Traits\HasRoles;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    /** @use HasFactory<\Database\Factories\UserFactory> */
    use HasFactory, Notifiable, HasRoles, HasApiTokens;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'email',
        'password',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    /**
     * The accessors to append to the model's array form.
     *
     * @var array
     */
    protected $appends = [
        'roles_list'
    ];

    /**
     * Get the user's roles as an array.
     */
    public function getRolesListAttribute()
    {
        return $this->roles()->pluck('name');
    }

    /**
     * Check if the user is an admin.
     */
    public function isAdmin(): bool
    {
        return $this->hasRole(UserType::ADMIN->value);
    }

    /**
     * Check if the user is a designer.
     */
    public function isDesigner(): bool
    {
        return $this->hasRole(UserType::DESIGNER->value);
    }

    /**
     * Check if the user is a client.
     */
    public function isClient(): bool
    {
        return $this->hasRole(UserType::CLIENT->value);
    }

    /**
     * Check if the user is a manager.
     */
    public function isManager(): bool
    {
        return $this->hasRole(UserType::MANAGER->value);
    }

    /**
     * Get the user's primary role.
     */
    public function getPrimaryRole(): string
    {
        $roles = $this->roles()->pluck('name')->toArray();

        // Return the first role or 'user' if no roles
        return !empty($roles) ? $roles[0] : 'user';
    }
}