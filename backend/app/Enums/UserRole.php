<?php

namespace App\Enums;

enum UserRole: string
{
    case Admin = 'admin';
    case Support = 'support';
    case Sales = 'sales';

    public static function values(): array
    {
        return array_column(self::cases(), 'value');
    }
}
