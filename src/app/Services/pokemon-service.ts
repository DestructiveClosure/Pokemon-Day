import { computed, Injectable, signal } from '@angular/core';
import { Pokemon } from "./Model/pokemon";

@Injectable({ providedIn: 'root' })
export class PokemonService {
    // Capturing all of the data from App.ts into the Service
    private pokemonList = signal<Pokemon[]>([
        {
            id: 1,
            name: "bulbasaur",
            baseExperience: 64,
            height: 7,
            weight: 69,
            image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/shiny/1.png",
            action: "opened"
        },
        {
            id: 2,
            name: "ivysaur",
            baseExperience: 142,
            height: 10,
            weight: 130,
            image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/shiny/2.png",
            action: "favourited"
        },
        {
            id: 3,
            name: "venusaur",
            baseExperience: 263,
            height: 20,
            weight: 1000,
            image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/shiny/3.png",
            action: "opened"
        },
        {
            id: 4,
            name: "charmander",
            baseExperience: 62,
            height: 6,
            weight: 85,
            image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/shiny/4.png",
            action: "favourited"
        },
        {
            id: 5,
            name: "charmeleon",
            baseExperience: 142,
            height: 11,
            weight: 190,
            image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/shiny/5.png"
        },
        {
            id: 6,
            name: "charizard",
            baseExperience: 267,
            height: 17,
            weight: 905,
            image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/shiny/6.png"
        }
    ]);

    // ReadOnly signal for components to consume
    pokemonCharacters = this.pokemonList.asReadonly();

    heavyPokemonChars = computed(() => this.pokemonList().filter((pokemon) => 
        pokemon.weight > 250
    ))

    pokemonCount = computed(() => this.pokemonList().length);

    // Creating an add function
    addPokemon(newPokemon: Pokemon){
        this.pokemonList.update(oldList => [...oldList, newPokemon]);
    }

    // There is no server to hand out ids yet, so a new brewery gets one more than the largest id.
    nextId(): number {
        return Math.max(0, ...this.pokemonList().map((pokemon) => pokemon.id)) + 1;
    }

    // // Used by the form when editing. Same lookup as getById, named for that purpose.
    getPokemon(id: number): Pokemon | undefined {
        return this.getById(id);
    }

    removePokemon(id: number){
        console.log(`Removed pokemon.\nID: ${id}`)
        this.pokemonList.update(pokemon => pokemon.filter(poke => poke.id !== id));
    }

    // GetById Function

    getById(id: number): Pokemon | undefined {
        return this.pokemonList().find((poke) => poke.id === id);
    }

    // map() builds a new array, so the signal sees a new reference and notifies its readers.
    updatePokemon(updated: Pokemon): void {
        this.pokemonList.update((list) => list.map((poke) => (poke.id === updated.id ? updated : poke)));
    }




}
