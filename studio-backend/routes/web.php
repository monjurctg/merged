<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Auth\WebAuthController;
use App\Http\Controllers\Admin\DashboardController;

Route::group(['middleware' => ['web']], function () {
    Route::get('/', function () {
        return view('welcome');
    });

    // General login route that redirects to admin login
    Route::get('/login', function () {
        return redirect()->route('admin.login');
    })->name('login');

    Route::get('/admin/login', [WebAuthController::class, 'showLoginForm'])->name('admin.login');
    Route::post('/admin/login', [WebAuthController::class, 'login']);

    Route::post('/admin/logout', [WebAuthController::class, 'logout'])->name('admin.logout');

    Route::get('/admin', [DashboardController::class, 'index'])->name('admin.home')->middleware(['auth', 'user.role:admin']);

    Route::get('/admin/dashboard', [DashboardController::class, 'index'])->name('admin.dashboard')->middleware(['auth']);

    // Admin Resource Routes
    Route::middleware(['auth'])->prefix('admin')->name('admin.')->group(function () {
        Route::resource('projects', \App\Http\Controllers\Admin\ProjectController::class);
        Route::resource('services', \App\Http\Controllers\Admin\ServiceController::class);
        Route::resource('team', \App\Http\Controllers\Admin\TeamMemberController::class);
        Route::resource('testimonials', \App\Http\Controllers\Admin\TestimonialController::class);
        Route::resource('blog', \App\Http\Controllers\Admin\BlogController::class)->parameters(['blog' => 'blogPost']);
        Route::resource('contacts', \App\Http\Controllers\Admin\ContactController::class)->only(['index', 'show', 'destroy', 'update']);
        Route::resource('bookings', \App\Http\Controllers\Admin\BookingController::class)->only(['index', 'update', 'destroy']);
    });
});