import { computed, Injectable, Service, signal } from '@angular/core';
import { Pokemon } from "./Model/pokemon";
import { PokemonListItem } from './pokemon-api';

@Injectable({ providedIn: 'root' })
export class MockPokemonService {
   
       // Full Pokémon details
       private pokemonList = signal<Pokemon[]>([
           {
               id: 1,
               name: 'bulbasaur',
               baseExperience: 64,
               height: 7,
               weight: 69,
               image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/shiny/1.png',
               action: 'opened'
           },
           {
               id: 2,
               name: 'ivysaur',
               baseExperience: 142,
               height: 10,
               weight: 130,
               image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/shiny/2.png',
               action: 'favourited'
           },
           {
               id: 3,
               name: 'venusaur',
               baseExperience: 263,
               height: 20,
               weight: 1000,
               image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/shiny/3.png',
               action: 'opened'
           },
           {
               id: 4,
               name: 'charmander',
               baseExperience: 62,
               height: 6,
               weight: 85,
               image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/shiny/4.png',
               action: 'favourited'
           },
           {
               id: 5,
               name: 'charmeleon',
               baseExperience: 142,
               height: 11,
               weight: 190,
               image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/shiny/5.png'
           },
           {
               id: 6,
               name: 'charizard',
               baseExperience: 267,
               height: 17,
               weight: 905,
               image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/shiny/6.png'
           }
       ]);
   
       // Basic Pokémon list from PokéAPI
       private pokemonApiList = signal<PokemonListItem[]>([]);
   
       // Read-only signals
       pokemonCharacters = this.pokemonList.asReadonly();
   
       pokemonApiCharacters = this.pokemonApiList.asReadonly();
   
       // Computed signals
        heavyPokemonChars = computed(() =>
            this.pokemonList().filter(pokemon => (pokemon.weight ?? 0) > 120)
        );
   
       pokemonCount = computed(() => this.pokemonList().length);
   
       // Add Pokémon
       addPokemon(newPokemon: Pokemon): void {
           this.pokemonList.update(oldList => [...oldList, newPokemon]);
       }
   
       // Generate next ID
       nextId(): number {
           return Math.max(0, ...this.pokemonList().map(pokemon => pokemon.id)) + 1;
       }
   
       // Get Pokémon
       getPokemon(id: number): Pokemon | undefined {
           return this.getById(id);
       }
   
       getById(id: number): Pokemon | undefined {
           return this.pokemonList().find(pokemon => pokemon.id === id);
       }
   
       // Remove Pokémon
       removePokemon(id: number): void {
           this.pokemonList.update(list =>
               list.filter(pokemon => pokemon.id !== id)
           );
       }
   
       // Update Pokémon
       updatePokemon(updated: Pokemon): void {
           this.pokemonList.update(list =>
               list.map(pokemon =>
                   pokemon.id === updated.id ? updated : pokemon
               )
           );
       }
   
       // Store full Pokémon details
       setPokeCharacters(pokemon: Pokemon[]): void {
           this.pokemonList.set(pokemon);
       }
   
       // Store basic Pokémon API list
       setPokemonList(pokemon: PokemonListItem[]): void {
           this.pokemonApiList.set(pokemon);
       }

       upsertPokemon(pokemon: Pokemon): void {
            this.pokemonList.update(current => {
                const index = current.findIndex(item => item.id === pokemon.id);

                if (index === -1) {
                return [...current, pokemon];
                }

                return current.map(item =>
                item.id === pokemon.id ? { ...item, ...pokemon } : item
                );
            });
        }

}
