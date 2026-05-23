<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Customer extends Model
{
    public $incrementing = false;

    protected $keyType = 'string';

    protected $fillable = [
        'id',
        'name',
        'company',
        'email',
        'phone',
        'lead_score',
        'tags',
        'notes',
        'ai_summary',
    ];

    protected $casts = [
        'tags' => 'array',
        'lead_score' => 'integer',
    ];

    public function conversations(): HasMany
    {
        return $this->hasMany(Conversation::class);
    }

    public function toApiArray(): array
    {
        $lastActivity = $this->conversations()->max('last_activity_at');

        return [
            'id' => $this->id,
            'name' => $this->name,
            'company' => $this->company,
            'email' => $this->email,
            'phone' => $this->phone,
            'lead_score' => $this->lead_score,
            'tags' => $this->tags ?? [],
            'notes' => $this->notes ?? '',
            'ai_summary' => $this->ai_summary ?? '',
            'total_conversations' => $this->conversations_count ?? $this->conversations()->count(),
            'last_contact' => $lastActivity
                ? \Carbon\Carbon::parse($lastActivity)->diffForHumans(short: true)
                : '—',
        ];
    }
}
