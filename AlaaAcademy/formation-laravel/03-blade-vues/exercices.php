<?php
/**
 * Module 03 — Blade & Vues
 * Exercices pratiques
 *
 * Ces exercices sont des fichiers Blade à créer dans resources/views/.
 * Le code PHP ici sert de description — implémentez les vues Blade correspondantes.
 */

// ────────────────────────────────────────────────────────────────────────────
// EXERCICE 1 — Layout + Section
// Fichier : resources/views/layouts/app.blade.php
//          + resources/views/home.blade.php
// ────────────────────────────────────────────────────────────────────────────
/*
Créer un layout principal avec :
- @yield('title', 'Mon Blog') dans le <title>
- @yield('meta_description') pour les méta SEO
- @stack('styles') dans le <head>
- Un header avec le nom du blog (config('blog.name'))
- @auth : lien "Tableau de bord" + bouton Déconnexion
- @guest : liens "Connexion" et "Inscription"
- @yield('content') pour le contenu principal
- Un footer avec l'année @php echo date('Y') @endphp
- @stack('scripts') avant </body>

Créer home.blade.php qui @extends ce layout :
- @section('title', 'Accueil')
- @section('meta_description', 'Bienvenue sur mon blog Laravel')
- Affiche un titre h1 et un message de bienvenue
- @push('scripts') : un script console.log('Home page loaded')
*/

// TODO : créer les fichiers Blade


// ────────────────────────────────────────────────────────────────────────────
// EXERCICE 2 — Composant avec variants
// Fichier : resources/views/components/badge.blade.php
// ────────────────────────────────────────────────────────────────────────────
/*
Créer un composant <x-badge> avec :

Props :
- color : 'red'|'green'|'blue'|'yellow'|'gray' (défaut: 'gray')
- size  : 'sm'|'md'|'lg' (défaut: 'md')
- icon  : optionnel, emoji ou null

Comportement :
- Classes CSS générées selon color + size avec @php + match()
- Si icon est défini, l'afficher avant le slot
- Doit accepter des attributs supplémentaires via $attributes->merge()

Utilisation attendue :
<x-badge color="green">Publié</x-badge>
<x-badge color="red" size="lg" icon="🔴">Urgent</x-badge>
<x-badge color="blue" class="ml-2">Nouveau</x-badge>
*/

// TODO : créer resources/views/components/badge.blade.php


// ────────────────────────────────────────────────────────────────────────────
// EXERCICE 3 — Composant card avec slots nommés
// Fichier : resources/views/components/card.blade.php
// ────────────────────────────────────────────────────────────────────────────
/*
Créer un composant <x-card> avec :

Slots nommés :
- $header  (optionnel)
- $slot    (contenu principal, toujours présent)
- $footer  (optionnel)

Props :
- :elevated="true|false" — ajoute une ombre plus prononcée si true

La carte ne doit afficher le div.header que si $header n'est pas vide.
Idem pour footer avec $footer->isEmpty().

Utilisation :
<x-card :elevated="true">
    <x-slot:header>
        <h2 class="text-xl">Mon titre</h2>
    </x-slot:header>
    <p>Contenu de la carte</p>
    <x-slot:footer>
        <a href="#">Lire la suite</a>
    </x-slot:footer>
</x-card>
*/

// TODO : créer resources/views/components/card.blade.php


// ────────────────────────────────────────────────────────────────────────────
// EXERCICE 4 — Formulaire avec validation
// Fichier : resources/views/articles/create.blade.php
// ────────────────────────────────────────────────────────────────────────────
/*
Créer une vue de formulaire de création d'article.

Exigences :
- @extends('layouts.app') avec @section('title', 'Créer un article')
- Formulaire POST vers route('articles.store') avec @csrf
- Champs : title (text), body (textarea), status (select: draft/published),
           tags (input text, séparés par virgule), is_featured (checkbox)
- Chaque champ utilise old() pour re-remplir après erreur
- Chaque champ affiche ses erreurs avec @error + $message
- La classe 'border-red-500' est ajoutée aux champs en erreur
- Un bouton "Créer" et un lien "Annuler" vers articles.index
- @push('scripts') : alerte si l'utilisateur quitte avec des données non sauvegardées
*/

// TODO : créer resources/views/articles/create.blade.php


// ────────────────────────────────────────────────────────────────────────────
// EXERCICE 5 — Directive @forelse + pagination
// Fichier : resources/views/articles/index.blade.php
// ────────────────────────────────────────────────────────────────────────────
/*
Créer la vue de liste des articles.

Exigences :
- @extends le layout
- @auth : bouton "Nouvel article" lien vers articles.create
- @forelse($articles as $article) avec @empty
- Dans la boucle :
  - Afficher $loop->iteration. Titre
  - @if($loop->first) : badge "Dernier ajout"
  - Statut avec <x-badge :color="$article->status === 'published' ? 'green' : 'gray'">
  - @can('update', $article) : liens Modifier/Supprimer
  - @can('delete', $article) : formulaire DELETE avec @csrf @method('DELETE')
- @empty : message "Aucun article" avec lien vers create si @auth
- Après la boucle : {{ $articles->links() }} pour la pagination
*/

// TODO : créer resources/views/articles/index.blade.php
