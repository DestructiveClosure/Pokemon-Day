import { JsonPipe } from '@angular/common';
import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { ReactiveFormsModule, FormControl, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { PokemonService } from '../../Services/pokemon-service';
import { Pokemon } from '../../Services/Model/pokemon';
import { Router } from '@angular/router';
import { heightDiffersFromWeight } from '../../Validators/heightValidator';


@Component({
  imports: [ReactiveFormsModule, JsonPipe],
  selector: 'app-pokemon-form',
  styleUrl: './pokemon-form.css',
  templateUrl: './pokemon-form.html',
})
export class PokemonForm {

  private formBuilder = inject(FormBuilder);

  private DEBUG = signal<boolean>(false);

  private router = inject(Router);

  private pokemonServ = inject(PokemonService);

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
    // An effect reruns when id() changes, so going from /edit/1 to /edit/2
    // refills the form even though Angular reuses the same component.
    effect(() => {
      const id = this.id();
      if (id === undefined) {
        return;
      }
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
  }

  protected onSubmit(): void{

    if(this.pokemonForm.invalid){
      return;
    }

    
    
    

      // getRawValue() includes disabled controls too. value would skip them.
      let formValue = this.pokemonForm.getRawValue();
      let id = this.isEditMode() ? Number(this.id()) : this.pokemonServ.nextId();

      let editing = this.isEditMode();

      const pokemon: Pokemon = {
        id,
        name: formValue.name ?? '',
        weight: Number(formValue.weight),
        height: Number(formValue.height),
        image: 'assets/images/poke-placeholder.png',
      }

      if(formValue.baseExp){
        pokemon.baseExperience = Number(formValue.baseExp);
      }

      if (editing) {
        this.pokemonServ.updatePokemon(pokemon);
      } else {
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
