<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ConversationController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\InboxSimulationController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {
    Route::post('/auth/login', [AuthController::class, 'login']);

    Route::middleware('auth:sanctum')->group(function () {
        Route::get('/auth/me', [AuthController::class, 'me']);
        Route::post('/auth/logout', [AuthController::class, 'logout']);

        Route::get('/overview', [DashboardController::class, 'overview']);
        Route::get('/conversations', [DashboardController::class, 'conversations']);
        Route::post('/conversations/{id}/draft', [ConversationController::class, 'draft']);
        Route::post('/inbox/simulate-incoming', [InboxSimulationController::class, 'incomingMessage']);
        Route::get('/customers', [DashboardController::class, 'customers']);

        Route::middleware('role:admin,sales')->group(function () {
            Route::get('/leads', [DashboardController::class, 'leads']);
        });

        Route::middleware('role:admin')->group(function () {
            Route::get('/workflows', [DashboardController::class, 'workflows']);
            Route::get('/integrations', [DashboardController::class, 'integrations']);
        });

        Route::middleware('role:admin,support')->group(function () {
            Route::get('/knowledge', [DashboardController::class, 'knowledge']);
        });
    });
});
