<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Gemini\Laravel\Facades\Gemini;

class SearchController extends Controller
{
    public function index()
    {
        return Inertia::render('Chatbot', [
            'title' => 'Sign In | ' . env('APP_NAME'),
        ]);
    }

    public function chat(Request $request)
    {
        $request->validate([
            'message' => 'required|string',
        ]);

        $result = Gemini::generativeModel(
            model: 'gemini-1.5-flash'
        )->generateContent(
            $request->message
        );

        return response()->json([
            'reply' => $result->text(),
        ]);
    }
}