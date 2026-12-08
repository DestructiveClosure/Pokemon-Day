import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PokemonList } from './Components/pokemon-list/pokemon-list';


@Component({
  imports: [PokemonList, RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Pokemon Day');
  

  // pokemonCharacters: Pokemon[] = [
  //   {
  //     id: 1,
  //     name: "bulbasaur",
  //     baseExperience: 64,
  //     height: 7,
  //     weight: 69,
  //     image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/shiny/1.png"
  //   },
  //   {
  //     id: 2,
  //     name: "ivysaur",
  //     baseExperience: 142,
  //     height: 10,
  //     weight: 130,
  //     image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/shiny/2.png"
  //   },
  //   {
  //     id: 3,
  //     name: "venusaur",
  //     baseExperience: 263,
  //     height: 20,
  //     weight: 1000,
  //     image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/shiny/3.png"
  //   },
  //   {
  //     id: 4,
  //     name: "charmander",
  //     baseExperience: 62,
  //     height: 6,
  //     weight: 85,
  //     image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/shiny/4.png"
  //   },
  //   {
  //     id: 5,
  //     name: "charmeleon",
  //     baseExperience: 142,
  //     height: 11,
  //     weight: 190,
  //     image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/shiny/5.png"
  //   },
  //   {
  //     id: 6,
  //     name: "charizard",
  //     baseExperience: 267,
  //     height: 17,
  //     weight: 905,
  //     image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/shiny/6.png"
  //   }
  // ];
  
}
