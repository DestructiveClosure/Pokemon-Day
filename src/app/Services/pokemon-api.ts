import { effect, inject, Service } from '@angular/core';
import { PokemonService } from './pokemon-service';
import { POKEMON_CONFIG } from '../Config/pokemon-config';
import { Pokemon } from './Model/pokemon';
import { httpResource } from '@angular/common/http';

export interface PokemonResponse {
    count: number;
    next: string | null;
    previous: string | null;
    results: PokemonListItem[];
}

export interface PokemonListItem {
    name: string;
    url: string;
}

@Service()
export class PokemonApi {
    protected pokemonServ = inject(PokemonService);
    // Inject config file into the service

    private config = inject(POKEMON_CONFIG);
    // Inject HTTP Client to fetch Pokemon characters

    protected url = `${this.config.apiBaseUrl}/pokemon`;

    constructor(){
        effect(() => {
            // Setting characters to the new characters from the response data when value changes / Remove locally
            const response = this.pokemon.value();

            const pokemonList = response.results.map(pokemon => ({
                ...pokemon,
                id: Number(pokemon.url.split('/').filter(Boolean).pop())
            }));
            this.pokemonServ.setPokemonList(pokemonList)
            console.log('Pokemon:', pokemonList);
        })
    }

    pokemon = httpResource<PokemonResponse>(
        () => `${this.url}`,
        {
            defaultValue:{
                count: 0,
                next: null,
                previous: null,
                results: []
            }
        }
    )

    
}
