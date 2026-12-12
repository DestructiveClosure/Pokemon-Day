import { JsonPipe } from '@angular/common';
import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { ReactiveFormsModule, FormControl, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { PokemonService } from '../../Services/pokemon-service';
import { Pokemon } from '../../Services/Model/pokemon';
import { Router } from '@angular/router';
import { heightDiffersFromWeight } from '../../Validators/heightValidator';
import { PokemonApi } from '../../Services/pokemon-api';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  imports: [ReactiveFormsModule, JsonPipe, MatInputModule, MatFormFieldModule],
  selector: 'app-pokemon-form',
  styleUrl: './pokemon-form.css',
  templateUrl: './pokemon-form.html',
})
export class PokemonForm {

  private formBuilder = inject(FormBuilder);

  private DEBUG = signal<boolean>(false);

  private router = inject(Router);

  private pokemonServ = inject(PokemonService);

  // Injecting SnackBar

  private snackBar = inject(MatSnackBar);

  // Injecting API

  private pokemonApi = inject(PokemonApi);

  id = input<string>();
  // private isEditMode = signal<boolean>(false);
  // Computing the isEditMode to check if the current id is equal not equal to undefined
  protected isEditMode = computed(() => this.id() !== undefined);
  // protected id = this.pokemonServ.nextId();

  pokemonForm = this.formBuilder.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    weight: ['', Validators.required],
    height: ['', Validators.required],
    baseExp: ['']
  }, {
    validators: heightDiffersFromWeight()
  })

  constructor(){
    // Effect 1: Watch the Route ID
    effect(() => {
      const id = this.id();

      if (id === undefined) {
        return;
      }

      // using the route ID to tell the API which pokemon we want.
      this.pokemonApi.selectedPokemonId.set(Number(id));

      const pokemon = this.pokemonServ.getPokemon(Number(id));

      if (pokemon) {
        // patchValue() fills only the fields it is given. The form has no id field,
        // so the id is ignored here and added back on submit.
        console.log('Pokemon retrieved:', pokemon);
        this.pokemonForm.patchValue({
           ...pokemon,
           weight: String(pokemon.weight),
           height: String(pokemon.height),
           // Providing a fallback for the baseExp value
           baseExp: pokemon.baseExperience == null ? '' : String(pokemon.baseExperience)
         });

          console.log('Form ID:', this.id() + "\n");
          console.log('Edit mode:', this.isEditMode() + "\n");
          console.log('Form values:', this.pokemonForm.value + "\n");
          console.log('Name:', this.pokemonForm.controls.name.value + "\n");
          console.log('Weight:', this.pokemonForm.controls.weight.value + "\n");
          console.log('Height:', this.pokemonForm.controls.height.value + "\n");
          console.log('Base Exp:', this.pokemonForm.controls.baseExp.value);
      }
    });

    // Effect 2: Watch for API Details
    effect(() => {
      if (!this.pokemonApi.pokemonDetails.hasValue()) {
          return;
      }

      const details = this.pokemonApi.pokemonDetails.value();


      if(details.id !== Number(this.id())) return;

      this.pokemonForm.patchValue({
        name: details.name,
        weight: String(details.weight),
        height: String(details.height),
        baseExp: String(details.base_experience)
      })

    
      console.log("Form populated: ", this.pokemonForm.value);
    })


  }

  protected onSubmit(): void{

      if(this.pokemonForm.invalid){
        return;
      }

    
    
    

      // getRawValue() includes disabled controls too. value would skip them.
      let formValue = this.pokemonForm.getRawValue();
      let id = this.isEditMode() ? Number(this.id()) : this.pokemonServ.nextId();

      let editing = this.isEditMode();

      const existingPokemon = this.pokemonServ.getPokemon(id);

      const pokemon: Pokemon = {
        ...existingPokemon,
        id,
        name: formValue.name ?? '',
        weight: Number(formValue.weight),
        height: Number(formValue.height)
      }

      if(formValue.baseExp){
        pokemon.baseExperience = Number(formValue.baseExp);
      }

      if (editing) {
        this.snackBar.open("Updated " + formValue.name + " successfully.", "Close");
        this.pokemonServ.updatePokemon(pokemon);
        
      } else {
        this.snackBar.open("Add " + formValue.name + " successful.", "Close");
        this.pokemonServ.addPokemon(pokemon);
      }
      this.router.navigate(['/pokemonList']);
      console.log(`Pokemon form submission success:`, this.pokemonForm.value)
      console.log(`\n\nUpdated pokemon characters: `, this.pokemonServ.pokemonCharacters());
     
  }
}

/* 

// console.log("Form Value", formValue.name)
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
  
    
    // if(!this.isEditMode()){
    //     this.pokemonServ.addPokemon(pokemon);
    //     this.pokemonForm.reset();
    //     this.router.navigate(['/']);
    // }
    // const formValue = this.pokemonForm.getRawValue();

    // const id = this.isEditMode() ? Number(this.id()) : this.pokemonServ.nextId();

    // const pokemon: Pokemon = {
    //   id: this.id(),
    //   name: formValue.name ?? '',
    //   weight: Number(formValue.weight),
    //   height: Number(formValue.height),
    //   image: 'assets/images/poke-placeholder.png',
    // }

    // if(formValue.baseExp !== ''){
    //   pokemon.baseExperience = Number(formValue.baseExp);
    // }

    // if (this.isEditMode()) {
    //   // this.pokemonServ.updateBrewery({ id, ...formValue });
    // } else {
    //   this.pokemonServ.addPokemon({ id, ...formValue });
    // }
