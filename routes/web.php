<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\SystemController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard/Overview');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard/focus', function () {
        return Inertia::render('Dashboard/Focus');
    })->name('dashboard.focus');
    
    Route::get('/dashboard/pomodoro', function () {
        return Inertia::render('Dashboard/Pomodoro');
    })->name('dashboard.pomodoro');
    
    Route::get('/dashboard/break', function () {
        return Inertia::render('Dashboard/Break');
    })->name('dashboard.break');
    
    Route::get('/dashboard/lunch', function () {
        return Inertia::render('Dashboard/Lunch');
    })->name('dashboard.lunch');
    
    // 😈💤 ULTIMATE BREAK ENFORCER ROUTES 💤😈
    Route::post('/api/system/sleep', [SystemController::class, 'sleepPC'])
        ->middleware('throttle:10,1') // Increased to 10 requests per minute for testing
        ->name('system.sleep');
        
    Route::get('/api/system/test-sleep', [SystemController::class, 'testSleep'])
        ->name('system.test-sleep');
});

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
