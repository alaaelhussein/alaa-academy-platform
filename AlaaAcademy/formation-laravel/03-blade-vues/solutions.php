<?php
/**
 * Module 03 — Blade & Vues
 * Solutions complètes
 */

// ────────────────────────────────────────────────────────────────────────────
// SOLUTION 1 — Layout + Section
// ────────────────────────────────────────────────────────────────────────────
/*
<!-- resources/views/layouts/app.blade.php -->
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>@yield('title', 'Mon Blog') — {{ config('blog.name', 'MonBlog') }}</title>
    <meta name="description" content="@yield('meta_description', '')">
    <link rel="stylesheet" href="/css/app.css">
    @stack('styles')
</head>
<body class="bg-gray-50 min-h-screen flex flex-col">

    <header class="bg-white shadow-sm sticky top-0 z-10">
        <nav class="container mx-auto px-4 py-3 flex items-center justify-between">
            <a href="{{ route('home') }}" class="text-xl font-bold text-red-600">
                {{ config('blog.name', 'MonBlog') }}
            </a>
            <div class="flex items-center gap-4">
                <a href="{{ route('articles.index') }}" class="hover:text-red-600">Articles</a>
                @auth
                    <a href="{{ route('dashboard') }}" class="hover:text-red-600">Tableau de bord</a>
                    <form action="{{ route('logout') }}" method="POST" class="inline">
                        @csrf
                        <button class="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700">
                            Déconnexion
                        </button>
                    </form>
                @endauth
                @guest
                    <a href="{{ route('login') }}" class="hover:text-red-600">Connexion</a>
                    <a href="{{ route('register') }}" class="bg-red-600 text-white px-3 py-1 rounded">
                        Inscription
                    </a>
                @endguest
            </div>
        </nav>
    </header>

    <main class="container mx-auto px-4 py-8 flex-1">
        @if(session('success'))
            <div class="bg-green-50 border-l-4 border-green-400 text-green-800 p-4 mb-6 rounded">
                ✅ {{ session('success') }}
            </div>
        @endif
        @yield('content')
    </main>

    <footer class="bg-gray-800 text-gray-400 text-center py-4">
        © @php echo date('Y') @endphp {{ config('blog.name', 'MonBlog') }} — Formation Laravel
    </footer>

    <script src="/js/app.js"></script>
    @stack('scripts')
</body>
</html>

<!-- resources/views/home.blade.php -->
@extends('layouts.app')

@section('title', 'Accueil')
@section('meta_description', 'Bienvenue sur mon blog Laravel')

@section('content')
    <div class="text-center py-12">
        <h1 class="text-4xl font-bold text-gray-800 mb-4">
            Bienvenue sur {{ config('blog.name') }} 🚀
        </h1>
        <p class="text-gray-600 text-lg mb-8">
            Un blog construit avec Laravel 11 pour apprendre le développement backend.
        </p>
        <a href="{{ route('articles.index') }}" class="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700">
            Lire les articles
        </a>
    </div>
@endsection

@push('scripts')
    <script>console.log('Home page loaded');</script>
@endpush
*/

// ────────────────────────────────────────────────────────────────────────────
// SOLUTION 2 — Composant Badge
// ────────────────────────────────────────────────────────────────────────────
/*
<!-- resources/views/components/badge.blade.php -->
@props(['color' => 'gray', 'size' => 'md', 'icon' => null])

@php
$colorClasses = match($color) {
    'red'    => 'bg-red-100 text-red-700 border-red-200',
    'green'  => 'bg-green-100 text-green-700 border-green-200',
    'blue'   => 'bg-blue-100 text-blue-700 border-blue-200',
    'yellow' => 'bg-yellow-100 text-yellow-700 border-yellow-200',
    default  => 'bg-gray-100 text-gray-700 border-gray-200',
};

$sizeClasses = match($size) {
    'sm'  => 'text-xs px-1.5 py-0.5',
    'lg'  => 'text-sm px-3 py-1.5',
    default => 'text-xs px-2 py-1',
};
@endphp

<span {{ $attributes->merge(['class' => "inline-flex items-center gap-1 border rounded-full font-medium {$colorClasses} {$sizeClasses}"]) }}>
    @if($icon){{ $icon }} @endif
    {{ $slot }}
</span>
*/

// ────────────────────────────────────────────────────────────────────────────
// SOLUTION 3 — Composant Card avec slots nommés
// ────────────────────────────────────────────────────────────────────────────
/*
<!-- resources/views/components/card.blade.php -->
@props(['elevated' => false])

@php
$shadow = $elevated ? 'shadow-lg' : 'shadow-sm';
@endphp

<div {{ $attributes->merge(['class' => "bg-white rounded-xl border border-gray-100 {$shadow} overflow-hidden"]) }}>
    @if(!$header->isEmpty())
        <div class="px-6 py-4 border-b border-gray-100 bg-gray-50">
            {{ $header }}
        </div>
    @endif

    <div class="px-6 py-4">
        {{ $slot }}
    </div>

    @if(!$footer->isEmpty())
        <div class="px-6 py-4 border-t border-gray-100 bg-gray-50 flex justify-end">
            {{ $footer }}
        </div>
    @endif
</div>
*/

// ────────────────────────────────────────────────────────────────────────────
// SOLUTION 4 — Formulaire de création d'article
// ────────────────────────────────────────────────────────────────────────────
/*
<!-- resources/views/articles/create.blade.php -->
@extends('layouts.app')
@section('title', 'Créer un article')

@section('content')
<div class="max-w-2xl mx-auto">
    <h1 class="text-2xl font-bold mb-6">Créer un article</h1>

    <form action="{{ route('articles.store') }}" method="POST"
          id="articleForm" class="space-y-5">
        @csrf

        <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">
                Titre <span class="text-red-500">*</span>
            </label>
            <input type="text" name="title" id="title"
                   value="{{ old('title') }}"
                   class="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-300
                          @error('title') border-red-500 @else border-gray-300 @enderror">
            @error('title')
                <p class="text-red-600 text-sm mt-1">{{ $message }}</p>
            @enderror
        </div>

        <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">
                Contenu <span class="text-red-500">*</span>
            </label>
            <textarea name="body" id="body" rows="10"
                      class="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-300
                             @error('body') border-red-500 @else border-gray-300 @enderror">{{ old('body') }}</textarea>
            @error('body')
                <p class="text-red-600 text-sm mt-1">{{ $message }}</p>
            @enderror
        </div>

        <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Statut</label>
            <select name="status"
                    class="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-300">
                @foreach(['draft' => 'Brouillon', 'published' => 'Publié'] as $value => $label)
                    <option value="{{ $value }}"
                        {{ old('status', 'draft') === $value ? 'selected' : '' }}>
                        {{ $label }}
                    </option>
                @endforeach
            </select>
        </div>

        <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">
                Tags <span class="text-gray-400 text-xs">(séparés par virgule)</span>
            </label>
            <input type="text" name="tags" value="{{ old('tags') }}"
                   placeholder="laravel, php, backend"
                   class="w-full border border-gray-300 rounded-lg px-3 py-2 @error('tags') border-red-500 @enderror">
            @error('tags')
                <p class="text-red-600 text-sm mt-1">{{ $message }}</p>
            @enderror
        </div>

        <div class="flex items-center gap-2">
            <input type="checkbox" id="is_featured" name="is_featured" value="1"
                   {{ old('is_featured') ? 'checked' : '' }}
                   class="rounded border-gray-300 text-red-600 focus:ring-red-500">
            <label for="is_featured" class="text-sm font-medium text-gray-700">
                Article mis en avant
            </label>
        </div>

        <div class="flex items-center gap-3 pt-2">
            <button type="submit"
                    class="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-medium">
                Créer l'article
            </button>
            <a href="{{ route('articles.index') }}"
               class="text-gray-600 hover:text-gray-800 px-4 py-2">
                Annuler
            </a>
        </div>
    </form>
</div>
@endsection

@push('scripts')
<script>
let formDirty = false;
const form = document.getElementById('articleForm');

form.querySelectorAll('input, textarea, select').forEach(el => {
    el.addEventListener('change', () => formDirty = true);
});

window.addEventListener('beforeunload', (e) => {
    if (formDirty) {
        e.preventDefault();
        e.returnValue = 'Vous avez des modifications non sauvegardées. Quitter ?';
    }
});

form.addEventListener('submit', () => formDirty = false);
</script>
@endpush
*/

// ────────────────────────────────────────────────────────────────────────────
// SOLUTION 5 — Liste des articles
// ────────────────────────────────────────────────────────────────────────────
/*
<!-- resources/views/articles/index.blade.php -->
@extends('layouts.app')
@section('title', 'Articles')

@section('content')
<div class="flex items-center justify-between mb-6">
    <h1 class="text-2xl font-bold">Articles</h1>
    @auth
        <a href="{{ route('articles.create') }}"
           class="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700">
            + Nouvel article
        </a>
    @endauth
</div>

@forelse($articles as $article)
    <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-4">
        <div class="flex items-start justify-between gap-4">
            <div class="flex-1">
                <div class="flex items-center gap-2 mb-1">
                    <span class="text-gray-400 text-sm">{{ $loop->iteration }}.</span>
                    @if($loop->first)
                        <x-badge color="blue" size="sm">Dernier ajout</x-badge>
                    @endif
                </div>
                <h2 class="text-lg font-semibold">
                    <a href="{{ route('articles.show', $article) }}" class="hover:text-red-600">
                        {{ $article->title }}
                    </a>
                </h2>
                <p class="text-gray-500 text-sm mt-1">{{ $article->excerpt }}</p>
            </div>
            <x-badge :color="$article->status === 'published' ? 'green' : 'gray'">
                {{ $article->status === 'published' ? 'Publié' : 'Brouillon' }}
            </x-badge>
        </div>

        @can('update', $article)
            <div class="flex gap-3 mt-4 pt-4 border-t border-gray-100">
                <a href="{{ route('articles.edit', $article) }}"
                   class="text-sm text-blue-600 hover:underline">Modifier</a>

                @can('delete', $article)
                    <form action="{{ route('articles.destroy', $article) }}" method="POST"
                          onsubmit="return confirm('Supprimer cet article définitivement ?')">
                        @csrf
                        @method('DELETE')
                        <button class="text-sm text-red-600 hover:underline">Supprimer</button>
                    </form>
                @endcan
            </div>
        @endcan
    </div>
@empty
    <div class="bg-blue-50 border-l-4 border-blue-400 text-blue-800 p-4 rounded">
        Aucun article pour le moment.
        @auth
            <a href="{{ route('articles.create') }}" class="underline font-medium">
                Publiez le premier !
            </a>
        @endauth
    </div>
@endforelse

{{-- Pagination --}}
<div class="mt-6">
    {{ $articles->links() }}
</div>
@endsection
*/
