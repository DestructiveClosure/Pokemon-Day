import { Component, computed, inject, input, signal, effect } from '@angular/core';
import { PokemonService } from '../../Services/pokemon-service';
import { Router, RouterLink } from '@angular/router';
import { PokemonApi } from '../../Services/pokemon-api';
import { TitleCasePipe } from '@angular/common';
import { PokemonHeightPipe } from '../../Pipes/pokemon-height-pipe';
import { PokemonWeightPipe } from '../../Pipes/pokemon-weight-pipe';

@Component({
  imports: [RouterLink, TitleCasePipe, PokemonHeightPipe, PokemonWeightPipe],
  selector: 'app-pokemon-detail',
  styleUrl: './pokemon-detail.css',
  templateUrl: './pokemon-detail.html',
})
export class PokemonDetail {
    // Match the :id in the route path
    id = input.required<string>();

    private router = inject(Router);

    private pokemonServ = inject(PokemonService);

    protected DEBUG = signal<boolean>(true);

    // Debugging 
    protected pokemonApi = inject(PokemonApi);

    // Find the matching pokemon to display on the view
    pokemon = computed(() => this.pokemonServ.pokemonCharacters().find(poke => poke.id === Number(this.id())));

    
    constructor(){
        // Effect 1: Request details for selected pokemon
        effect(() => {
            const id = Number(this.id());

            this.pokemonApi.selectedPokemonId.set(id);
            
        }) 
        // Store API details in PokeService
        effect(() => {

            if (!this.pokemonApi.pokemonDetails.hasValue()) {
                return;
            }

            const details = this.pokemonApi.pokemonDetails.value();

            if (details.id !== Number(this.id())) {
                return;
            }

            const existingPokemon = this.pokemonServ.getPokemon(details.id);

            if (!existingPokemon) {
                return;
            }

            // Only update if additional information is missing
            const needsUpdate =
                existingPokemon.baseExperience == null ||
                existingPokemon.stats == null;

            if (!needsUpdate) {
                return;
            }

            this.pokemonServ.updatePokemon({
                ...existingPokemon,
                baseExperience: existingPokemon.baseExperience ?? details.base_experience,
                height: existingPokemon.height ?? details.height,
                weight: existingPokemon.weight ?? details.weight,
                stats: existingPokemon.stats ?? details.stats.map(stat => ({
                    name: stat.stat.name,
                    value: stat.base_stat
                }))
            });

        });
    }
    goBack(): void{
        this.router.navigate(['/pokemonList']);
    }
}
