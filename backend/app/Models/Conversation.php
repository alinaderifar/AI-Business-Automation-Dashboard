<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Conversation extends Model
{
    public $incrementing = false;

    protected $keyType = 'string';

    protected $fillable = [
        'id',
        'customer_id',
        'customer_name',
        'company',
        'channel',
        'preview',
        'sentiment',
        'priority',
        'category',
        'lead_score',
        'unread',
        'ai_summary',
        'last_activity_at',
    ];

    protected $casts = [
        'unread' => 'boolean',
        'lead_score' => 'integer',
        'last_activity_at' => 'datetime',
    ];

    public function customer(): BelongsTo
    {
        return $this->belongsTo(Customer::class);
    }

    public function messages(): HasMany
    {
        return $this->hasMany(Message::class)->orderBy('sort_order');
    }

    public function getUpdatedAtLabelAttribute(): string
    {
        return $this->last_activity_at?->diffForHumans(short: true) ?? '—';
    }

    public function toApiArray(): array
    {
        return [
            'id' => $this->id,
            'customer' => $this->customer_name,
            'company' => $this->company,
            'channel' => $this->channel,
            'preview' => $this->preview,
            'sentiment' => $this->sentiment,
            'priority' => $this->priority,
            'category' => $this->category,
            'lead_score' => $this->lead_score,
            'unread' => $this->unread,
            'updated_at' => $this->updated_at_label,
            'ai_summary' => $this->ai_summary,
            'messages' => $this->messages->map(fn (Message $m) => $m->toApiArray())->all(),
        ];
    }

    public function toAiContext(): array
    {
        return $this->toApiArray();
    }
}
