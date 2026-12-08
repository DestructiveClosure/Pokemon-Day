import { Routes } from '@angular/router';
import { PokemonList } from './Components/pokemon-list/pokemon-list';
import { PageNotFound } from './Components/page-not-found/page-not-found';
import { PokemonDetail } from './Components/pokemon-detail/pokemon-detail';
import { PokemonForm } from './Components/pokemon-form/pokemon-form';

export const routes: Routes = [
    /* Defining app's routes */
    { path: '', redirectTo: '/pokemonList', pathMatch: 'full' },
    { path: 'pokemonList', component: PokemonList },
    { path: 'pokemonList/:id', component: PokemonDetail },
    {path: 'edit/:id', component: PokemonForm},
    { path: 'add-pokemon', component: PokemonForm },
    { path: '**', component: PageNotFound },   // 404, must be last
];
