import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ 
  name: 'pokemonHeight'
})

export class PokemonHeightPipe implements PipeTransform {
  transform(value: number | null | undefined): string {
    if (value == null) return 'N/A';
    return `${(value / 10).toFixed(1)} m`;
  }
} 