import { JsonPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormControl, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { PokemonService } from '../../Services/pokemon-service';
import { Pokemon } from '../../Services/Model/pokemon';
import { Router } from '@angular/router';


@Component({
  imports: [ReactiveFormsModule, JsonPipe],
  selector: 'app-pokemon-form',
  styleUrl: './pokemon-form.css',
  templateUrl: './pokemon-form.html',
})
export class PokemonForm {

  private formBuilder = inject(FormBuilder);

  private router = inject(Router);

  private pokemonServ = inject(PokemonService);

  private isEditMode = signal<boolean>(false);
  // protected id = this.pokemonServ.nextId();

  pokemonForm = this.formBuilder.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    weight: ['', Validators.required],
    height: ['', Validators.required],
    baseExp: ['']
  })

  onSubmit(): void{

    if(this.pokemonForm.invalid){
      return;
    }

    const formValue = this.pokemonForm.getRawValue();
    console.log("Form Value", formValue.name)
    // let newWeight = Number(formValue.weight);
    // let newHeight = Number(formValue.height);
    // let newBaseExp = Number(formValue.baseExp);
    // const updatedFormValue = {
    //   /* Spreading the existing */
    //   ...formValue,
    //   // Updating the remaining
    //   weight: Number(formValue.weight),
    //   height: Number(formValue.height),
    //   baseExp: Number(formValue.baseExp),
    // };
    const pokemon: Pokemon = {
      id: this.pokemonServ.nextId(),
      name: formValue.name ?? '',
      weight: Number(formValue.weight),
      height: Number(formValue.height),
      image: 'assets/images/poke-placeholder.png',
    }

    if(formValue.baseExp !== ''){
      pokemon.baseExperience = Number(formValue.baseExp);
    }
    
    if(!this.isEditMode()){
        this.pokemonServ.addPokemon(pokemon);
        this.pokemonForm.reset();
        this.router.navigate(['/']);
    }
    
     console.log(`Pokemon form submission success:`, this.pokemonForm.value)
     console.log(`\n\nUpdated pokemon characters: `, this.pokemonServ.pokemonCharacters());
     
  }
}
