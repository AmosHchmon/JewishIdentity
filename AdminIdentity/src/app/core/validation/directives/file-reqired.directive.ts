import { Directive, Input, forwardRef } from '@angular/core';
import { NG_VALIDATORS, Validator, AbstractControl, ValidationErrors } from '@angular/forms';

@Directive({
  selector: '[appFileRequired][ngModel]',
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: forwardRef(() => FileRequiredDirective),
      multi: true
    }
  ]
})
export class FileRequiredDirective implements Validator {
  @Input() appFileRequired: boolean = false;

  validate(control: AbstractControl): ValidationErrors | null {
    if (this.appFileRequired && (!control.value || control.value.length === 0)) {
      return { requiredFile: true }; // Validation error key
    }
    return null; // Valid
  }
}

