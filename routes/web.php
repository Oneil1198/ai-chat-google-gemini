<?php

use Inertia\Inertia;
use Illuminate\Support\Facades\Route;

Route::get('/', [\App\Http\Controllers\SearchController::class,'index']);
Route::post('/ai-chat', [\App\Http\Controllers\SearchController::class,'chat']);
