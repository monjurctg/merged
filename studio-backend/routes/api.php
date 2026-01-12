<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

// Public API routes
Route::prefix('v1')->group(function () {
    Route::post('/auth/login', [\App\Http\Controllers\Api\AuthController::class, 'login']);
    Route::post('/auth/register', [\App\Http\Controllers\Api\AuthController::class, 'register']);
    Route::get('/projects', [\App\Http\Controllers\Api\ProjectController::class, 'index']);
    Route::get('/projects/{slug}', [\App\Http\Controllers\Api\ProjectController::class, 'show']);
    Route::get('/services', [\App\Http\Controllers\Api\ServiceController::class, 'index']);
    Route::get('/testimonials', [\App\Http\Controllers\Api\TestimonialController::class, 'index']);
    Route::get('/blog', [\App\Http\Controllers\Api\BlogController::class, 'index']);
    Route::get('/blog/{slug}', [\App\Http\Controllers\Api\BlogController::class, 'show']);
    Route::post('/contact', [\App\Http\Controllers\Api\ContactController::class, 'store']);
    Route::get('/team-members', [\App\Http\Controllers\Api\Admin\TeamMemberController::class, 'index']);

    // Estimate calculation route
    Route::post('/estimate', [\App\Http\Controllers\Api\EstimateController::class, 'calculate']);
    Route::post('/bookings', [\App\Http\Controllers\Api\BookingController::class, 'store']);

    // AI API routes (placeholders for future implementation)
    Route::post('/ai/chat', [\App\Http\Controllers\Api\AiController::class, 'chat']);
    Route::post('/ai/generate-case-study', [\App\Http\Controllers\Api\AiController::class, 'generateCaseStudy']);
});

// Protected API routes
Route::middleware(['auth:sanctum'])->prefix('v1')->group(function () {
    Route::post('/auth/logout', [\App\Http\Controllers\Api\AuthController::class, 'logout']);
    Route::get('/auth/user', [\App\Http\Controllers\Api\AuthController::class, 'user']);
});