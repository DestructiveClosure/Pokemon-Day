import { Routes } from '@angular/router';

export const routes: Routes = [
    /* Defining app's routes */
    { 
        path: '', 
        redirectTo: '/pokemonList', 
        pathMatch: 'full' 
    },
    {
        path: 'pokemonList',
        loadComponent: () => import('./Components/pokemon-list/pokemon-list').then(m => m.PokemonList)
    },
    {
        path: 'pokemonList/:id', 
        loadComponent: () => import('./Components/pokemon-detail/pokemon-detail').then(m => m.PokemonDetail)
    },
    {
        path: 'edit/:id', 
        loadComponent: () => import('./Components/pokemon-form/pokemon-form').then(m => m.PokemonForm)
    },
    { 
        path: 'add-pokemon',
        loadComponent: () => import('./Components/pokemon-form/pokemon-form').then(m => m.PokemonForm)
    },
    { 
        path: '**', 
        loadComponent: () => import('./Components/page-not-found/page-not-found').then(m => m.PageNotFound)
    },   // 404, must be last
];
``