import { Component, computed, inject, input, signal } from '@angular/core';
import { PokemonService } from '../../Services/pokemon-service';
import { Router, RouterLink } from '@angular/router';
import { PokemonApi } from '../../Services/pokemon-api';

@Component({
  imports: [RouterLink],
  selector: 'app-pokemon-detail',
  styleUrl: './pokemon-detail.css',
  templateUrl: './pokemon-detail.html',
})
export class PokemonDetail {
    // Match the :id in the route path
    id = input.required<string>();

    private router = inject(Router);

    private pokemonServ = inject(PokemonService);

    private DEBUG = signal<boolean>(false);

    // Debugging 
    private pokemonApi = inject(PokemonApi);

    // Find the matching pokemon to display on the view
    pokemon = computed(() => this.pokemonServ.pokemonCharacters().find(poke => poke.id === Number(this.id())));

    // Capturing all the pokemon in one array of 'details'
    private details = this.pokemonApi.pokemonDetails.value();
    

    showDetails() {
        if (!this.pokemonApi.pokemonDetails.hasValue()) return;

        const details = this.pokemonApi.pokemonDetails.value();

        console.log(details.name);
        console.log(details.stats);
        console.log('Pokemon details:', details);
        // Logging all the keys in the object
        console.log('All keys:', Object.keys(details));
    }

    goBack(): void{
        this.router.navigate(['/pokemonList']);
    }
}
