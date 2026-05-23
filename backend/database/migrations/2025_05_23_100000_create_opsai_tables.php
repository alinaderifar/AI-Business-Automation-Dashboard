<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('customers', function (Blueprint $table) {
            $table->string('id')->primary();
            $table->string('name');
            $table->string('company')->nullable();
            $table->string('email')->nullable();
            $table->string('phone')->nullable();
            $table->unsignedSmallInteger('lead_score')->default(0);
            $table->json('tags')->nullable();
            $table->text('notes')->nullable();
            $table->text('ai_summary')->nullable();
            $table->timestamps();
        });

        Schema::create('conversations', function (Blueprint $table) {
            $table->string('id')->primary();
            $table->string('customer_id')->nullable();
            $table->string('customer_name');
            $table->string('company')->nullable();
            $table->string('channel', 32);
            $table->string('preview', 500);
            $table->string('sentiment', 32);
            $table->string('priority', 32);
            $table->string('category', 32);
            $table->unsignedSmallInteger('lead_score')->default(0);
            $table->boolean('unread')->default(false);
            $table->text('ai_summary')->nullable();
            $table->timestamp('last_activity_at')->nullable();
            $table->timestamps();

            $table->foreign('customer_id')->references('id')->on('customers')->nullOnDelete();
            $table->index(['category', 'lead_score']);
            $table->index('unread');
        });

        Schema::create('messages', function (Blueprint $table) {
            $table->id();
            $table->string('conversation_id');
            $table->string('role', 32);
            $table->text('content');
            $table->timestamp('sent_at')->nullable();
            $table->unsignedSmallInteger('sort_order')->default(0);
            $table->timestamps();

            $table->foreign('conversation_id')->references('id')->on('conversations')->cascadeOnDelete();
        });

        Schema::create('workflows', function (Blueprint $table) {
            $table->string('id')->primary();
            $table->string('name');
            $table->string('trigger');
            $table->string('action');
            $table->boolean('enabled')->default(true);
            $table->unsignedInteger('runs')->default(0);
            $table->timestamps();
        });

        Schema::create('integrations', function (Blueprint $table) {
            $table->string('id')->primary();
            $table->string('name');
            $table->string('status', 32);
            $table->string('description');
            $table->timestamps();
        });

        Schema::create('knowledge_documents', function (Blueprint $table) {
            $table->string('id')->primary();
            $table->string('name');
            $table->string('type', 16);
            $table->string('size', 32);
            $table->string('status', 32);
            $table->string('uploaded_at_label');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('messages');
        Schema::dropIfExists('conversations');
        Schema::dropIfExists('customers');
        Schema::dropIfExists('workflows');
        Schema::dropIfExists('integrations');
        Schema::dropIfExists('knowledge_documents');
    }
};
