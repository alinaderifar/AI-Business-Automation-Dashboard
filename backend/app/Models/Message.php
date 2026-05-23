<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Message extends Model
{
    protected $fillable = [
        'conversation_id',
        'role',
        'content',
        'sent_at',
        'sort_order',
    ];

    protected $casts = [
        'sent_at' => 'datetime',
        'sort_order' => 'integer',
    ];

    public function conversation(): BelongsTo
    {
        return $this->belongsTo(Conversation::class);
    }

    public function toApiArray(): array
    {
        return [
            'id' => (string) $this->id,
            'role' => $this->role,
            'content' => $this->content,
            'time' => $this->sent_at?->format('g:i A') ?? '',
        ];
    }
}
