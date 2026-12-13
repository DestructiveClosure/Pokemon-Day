import { Component, inject, input, output, signal } from '@angular/core';
import { Pokemon } from '../../Services/Model/pokemon';
import { PokemonEvent } from '../../Services/Model/pokemon-event';
import { PokemonService } from '../../Services/pokemon-service';
import { RouterLink } from '@angular/router';
import { CopyText } from '../../Directives/copy-text';
import {MatCardModule} from '@angular/material/card';
import { AppConfirm } from '../../Directives/app-confirm';

@Component({
  imports: [RouterLink, CopyText,MatCardModule, AppConfirm],
  selector: 'app-pokemon-card',
  styleUrl: './pokemon-card.css',
  templateUrl: './pokemon-card.html',
})
export class PokemonCard {
  

  copied = signal(false);
  // Adding my first input of the app
  pokemon = input.required<Pokemon>();

  // Adding my first output of the app
  clicked = output<PokemonEvent>();

  // Remove output to bind onto component in list template
  remove = output<Pokemon>();

  expanded = true;

  hideDetails(event: MouseEvent): void{
    event.stopPropagation();
    this.expanded = !this.expanded;
  }

  toggle(): void{
    this.clicked.emit(this.pokemon());
  }

  // Function to emit the event

  removePokemon(): void{
    
    this.remove.emit(this.pokemon());
  }

  showCopiedNotice(): void{
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 2000);
  }
}


/* 

1. Add Mat-Card ✅

2. Add Mat-Input to Form ✅

3. Add Mat-Snackbar on Edit and Add ✅

4. Add Mat-Dialog on Remove Confirm? ✅

5. Add Mat-Paginator 







*/