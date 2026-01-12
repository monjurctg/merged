<?php

namespace App\Enums;

enum UserType: string
{
    case ADMIN = 'admin';
    case DESIGNER = 'designer';
    case CLIENT = 'client';
    case MANAGER = 'manager';

    /**
     * Get the label for the user type.
     */
    public function label(): string
    {
        return match($this) {
            self::ADMIN => 'Administrator',
            self::DESIGNER => 'Designer',
            self::CLIENT => 'Client',
            self::MANAGER => 'Manager',
        };
    }

    /**
     * Get all user types as an array.
     */
    public static function all(): array
    {
        return [
            self::ADMIN,
            self::DESIGNER,
            self::CLIENT,
            self::MANAGER,
        ];
    }

    /**
     * Get all user type labels as an array.
     */
    public static function labels(): array
    {
        return [
            self::ADMIN->value => self::ADMIN->label(),
            self::DESIGNER->value => self::DESIGNER->label(),
            self::CLIENT->value => self::CLIENT->label(),
            self::MANAGER->value => self::MANAGER->label(),
        ];
    }
}