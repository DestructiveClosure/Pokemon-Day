import { effect, inject, Service, Signal, signal } from '@angular/core';
import { PokemonService } from './pokemon-service';
import { POKEMON_CONFIG } from '../Config/pokemon-config';
import { computed } from '@angular/core';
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

// PokemonDetailsResponse interface

interface PokemonDetailsResponse {
  id: number;
  name: string;
  base_experience: number;
  height: number;
  weight: number;
  sprites: {
    front_default: string | null;
  };
  stats: {
    base_stat: number;
    stat: {
      name: string;
    };
  }[];
}

export function toPokemon(pokemon: PokemonListItem): Pokemon{
    const id = Number(pokemon.url.split('/').filter(Boolean).pop());
    return {
        id,
        name: pokemon.name,
        image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`
    }
}

@Service()
export class PokemonApi {
    private DEBUG = true;
    protected pokemonServ = inject(PokemonService);
    // Inject config file into the service

    private config = inject(POKEMON_CONFIG);
    // Inject HTTP Client to fetch Pokemon characters

    protected url = `${this.config.apiBaseUrl}/pokemon`;

    // Capturing the selectedPokemonId
    selectedPokemonId = signal<number | null>(null);

    // Set the Pokemon ID selected on the detail page
    setSelectedPokemon(id: number): void {
        this.selectedPokemonId.set(id);
    }

    constructor(){
        effect(() => {
            // Setting characters to the new characters from the response data when value changes / Remove locally
            const response = this.pokemon.value();

            // const pokemonList = response.results.map(pokemon => ({
            //     ...pokemon,
            //     id: Number(pokemon.url.split('/').filter(Boolean).pop())
            // }));
            const pokemonList = response.results.map(toPokemon);
            this.pokemonServ.setPokeCharacters(pokemonList)
            if(this.DEBUG){
                
                console.log('Pokemon: ', pokemonList);

                 // Reading the details request
                // this.selectedPokemonId.set(5); // Temporarily setting the pokemonID to test
                
                if (this.pokemonDetails.hasValue()) {
                        console.log('Pokemon details:', this.pokemonDetails.value());
                }
            }
        })
    }

    // PokemonResponse for each pokemon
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

    // CHANGED 12-13 PAGINATION
    pagedPokemon(pageIndex: Signal<number>, pageSize: Signal<number>){
        return httpResource<PokemonResponse>(
            () => ({
                url: this.url,
                params: {
                    limit: String(pageSize()),
                    offset: String(pageSize() * pageIndex()),
                }
            }),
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

    pokemonDetails = httpResource<PokemonDetailsResponse>(() => {
        const id = this.selectedPokemonId();

        if(id === null) return undefined;

        return `${this.url}/${id}`;
    })

    

    
}
