<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Workflow extends Model
{
    public $incrementing = false;

    protected $keyType = 'string';

    protected $fillable = ['id', 'name', 'trigger', 'action', 'enabled', 'runs'];

    protected $casts = [
        'enabled' => 'boolean',
        'runs' => 'integer',
    ];

    public function toApiArray(): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'trigger' => $this->trigger,
            'action' => $this->action,
            'enabled' => $this->enabled,
            'runs' => $this->runs,
        ];
    }
}
