import { Component, computed, effect, inject, signal } from '@angular/core';
import { Pokemon } from '../../Services/Model/pokemon';
import { PokemonCard } from '../pokemon-card/pokemon-card';
import { PokemonEvent } from '../../Services/Model/pokemon-event';
import { PokemonService } from '../../Services/pokemon-service';
import { PokemonApi, toPokemon } from '../../Services/pokemon-api';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';

@Component({
  imports: [PokemonCard, MatPaginatorModule],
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

    private api = inject(PokemonApi);

    // Pagination
    protected pageIndex = signal(0);
    protected pageSize = signal(10);

    protected apiPaths = this.api.pagedPokemon(this.pageIndex, this.pageSize);



    expanded = true;

    constructor() {
      effect(() => {
        if (!this.apiPaths.hasValue()) return;

        const response = this.apiPaths.value();

        for (const item of response.results) {
          this.pokemonServ.upsertPokemon(toPokemon(item));
        }
      });
      effect(() => {
        console.log(`Pokemon character count is currently: `, this.pokemonCounter())

        // console.log('Loading:', this.pokemonApi.pokemon.isLoading());
        console.log('Data:', this.pokemonApi.pokemon.value());
        // console.log('Error:', this.pokemonApi.pokemon.error());
      })
    }
    // Combining API pagination with local service collection
    // When the API page or service collection changes, Angular recalculates it
    pagedPokemon = computed(() => {
        // 1. Get the current API page
      const response = this.apiPaths.value();

      // 2. Convert the API results into Pokemon objects
      const pokemonFromApi = response.results.map(item => {
          return toPokemon(item);
      });

      // 3. Extract the IDs from the current API page
      const currentPageIds = pokemonFromApi.map(pokemon => {
          return pokemon.id;
      });

      
      const allPokemon = this.pokemonServ.pokemonCharacters();

      // Only return Pokemon belonging to the current page
      const filteredPokemon = allPokemon.filter(pokemon => {
          return currentPageIds.includes(pokemon.id);
      });

      return filteredPokemon;
    })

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
      this.snackBar.open(pokemon.name + " removed", "Close");
    }

    // Paginator onPage event
    protected onPage(e: PageEvent): void{
      this.pageIndex.set(e.pageIndex);
      this.pageSize.set(e.pageSize);
    }


}
