import { Component, input, output, signal } from '@angular/core';
import { Pokemon } from '../../Services/Model/pokemon';
import { PokemonEvent } from '../../Services/Model/pokemon-event';

@Component({
  imports: [],
  selector: 'app-pokemon-card',
  styleUrl: './pokemon-card.css',
  templateUrl: './pokemon-card.html',
})
export class PokemonCard {
  // Adding my first input of the app
  pokemon = input.required<Pokemon>();

  // Adding my first output of the app
  clicked = output<PokemonEvent>();

  expanded = true;

  hideDetails(event: MouseEvent): void{
    event.stopPropagation();
    this.expanded = !this.expanded;
  }

  toggle(): void{
    this.clicked.emit(this.pokemon());
  }
}
