import { Component, effect, inject } from '@angular/core';
import { Pokemon } from '../../Services/Model/pokemon';
import { PokemonCard } from '../pokemon-card/pokemon-card';
import { PokemonEvent } from '../../Services/Model/pokemon-event';
import { PokemonService } from '../../Services/pokemon-service';
import { PokemonApi } from '../../Services/pokemon-api';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  imports: [PokemonCard],
  selector: 'app-pokemon-list',
  styleUrl: './pokemon-list.css',
  templateUrl: './pokemon-list.html',
})
export class PokemonList {
    
    protected pokemonServ = inject(PokemonService);

    pokemonCharacters = this.pokemonServ.pokemonCharacters;

    heavyPokemon = this.pokemonServ.heavyPokemonChars();
    pokemonCounter = this.pokemonServ.pokemonCount;

    protected pokemonApi = inject(PokemonApi);

    private snackBar = inject(MatSnackBar);

    

    



    expanded = true;

    constructor() {
      effect(() => {
        console.log(`Pokemon character count is currently: `, this.pokemonCounter())

        // console.log('Loading:', this.pokemonApi.pokemon.isLoading());
        console.log('Data:', this.pokemonApi.pokemon.value());
        // console.log('Error:', this.pokemonApi.pokemon.error());
      })
    }

  


    // pokemonCharacters: Pokemon[] = [
  //     {
  //       id: 1,
  //       name: "bulbasaur",
  //       baseExperience: 64,
  //       height: 7,
  //       weight: 69,
  //       action: "opened",
  //       image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/shiny/1.png"
  //     },
  //     {
  //       id: 2,
  //       name: "ivysaur",
  //       baseExperience: 142,
  //       height: 10,
  //       weight: 130,
  //       action: "opened",
  //       image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/shiny/2.png"
  //     },
  //     {
  //       id: 3,
  //       name: "venusaur",
  //       baseExperience: 263,
  //       height: 20,
  //       weight: 1000,
  //       action: "opened",
  //       image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/shiny/3.png"
  //     },
  //     {
  //       id: 4,
  //       name: "charmander",
  //       baseExperience: 62,
  //       height: 6,
  //       weight: 85,
  //       action: "opened",
  //       image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/shiny/4.png"
  //     },
  //     {
  //       id: 5,
  //       name: "charmeleon",
  //       baseExperience: 142,
  //       height: 11,
  //       weight: 190,
  //       action: "favourited",
  //       image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/shiny/5.png"
  //     },
  //     {
  //       id: 6,
  //       name: "charizard",
  //       baseExperience: 267,
  //       height: 17,
  //       weight: 905,
  //       action: "opened",
  //       image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/shiny/6.png"
  //     }
  //   ];

    onCharacterOpen(pokemon: PokemonEvent): void{
      console.log("===============\n")
      console.log("ID: " + pokemon.id + "\nACTION: " + pokemon.action);
      console.log("===============\n")
    }

    hideHeavyCharacters(event: MouseEvent): void {
      this.expanded = !this.expanded;
    }

    // Adding the remove function inside the list from service

    onPokemonRemove(pokemon: Pokemon): void{
      this.pokemonServ.removePokemon(pokemon.id);
      this.snackBar.open("Removed " + pokemon.name + " successfully.", "Close");
    }


}
