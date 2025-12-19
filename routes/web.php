<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    Route::get('banner', function () {
        return Inertia::render('banner/index');
    })->name('banner');
    Route::get('rigid', function () {
        return Inertia::render('rigid/index');
    })->name('rigid');

    Route::get('adhesive', function () {
        return Inertia::render('adhesive/index');
    })->name('adhesive');

    Route::get('handheld', function () {
        return Inertia::render('handheld/index');
    })->name('handheld');

    Route::get('apparel', function () {
        return Inertia::render('apparel/index');
    })->name('apparel');

    Route::get('cart', function () {
        return Inertia::render('cart/cart');
    })->name('cart');

    // Customize page for product configuration (client-side Inertia page)
    Route::get('customize', function () {
        return Inertia::render('customize/index');
    })->name('customize');
});

require __DIR__ . '/settings.php';
