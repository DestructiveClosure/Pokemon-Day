import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormControl, FormGroup, FormBuilder, Validators } from '@angular/forms';


@Component({
  imports: [ReactiveFormsModule, JsonPipe],
  selector: 'app-pokemon-form',
  styleUrl: './pokemon-form.css',
  templateUrl: './pokemon-form.html',
})
export class PokemonForm {

  private formBuilder = inject(FormBuilder);
  dataSubmission = null;

  pokemonForm = this.formBuilder.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    weight: ['', Validators.required],
    height: ['', Validators.required],
    baseExp: ['']
  })

  onSubmit(): void{
     console.log(`Pokemon form submission success:`, this.pokemonForm.value)
  }
}
