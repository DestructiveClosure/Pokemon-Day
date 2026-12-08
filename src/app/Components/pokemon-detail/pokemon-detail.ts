import { Component, computed, inject, input } from '@angular/core';
import { PokemonService } from '../../Services/pokemon-service';
import { Router, RouterLink } from '@angular/router';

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

    // Find the matching pokemon to display on the view
    pokemon = computed(() => this.pokemonServ.pokemonCharacters().find(poke => poke.id === Number(this.id())));


    goBack(): void{
        this.router.navigate(['/pokemonList']);
    }
}
