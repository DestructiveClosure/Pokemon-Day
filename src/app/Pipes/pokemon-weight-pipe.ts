import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ 
  name: 'pokemonWeight'
})

export class PokemonWeightPipe implements PipeTransform {
  transform(value: number | null | undefined): string {
    if (value == null) return 'N/A';
    return `${(value / 10).toFixed(1)} kg`;
  }
}