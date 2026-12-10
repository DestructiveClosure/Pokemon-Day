import { AbstractControl, ValidationErrors, ValidatorFn } from "@angular/forms";

export function heightDiffersFromWeight(): ValidatorFn {
    return (form: AbstractControl): ValidationErrors | null => {
        const height = form.get('height')?.value;
        const weight = form.get('weight')?.value;

        if (height == null || weight == null || height === '' || weight === '') {
        return null;
        }

        return height === weight ? { heightMatchesWeight: true } : null;

    };
}