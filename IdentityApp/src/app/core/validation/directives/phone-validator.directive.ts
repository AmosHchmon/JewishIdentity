import { Directive } from '@angular/core';
import {
  NG_VALIDATORS,
  FormControl,
  ValidatorFn,
  Validator,
  AbstractControl,
  ValidationErrors
} from '@angular/forms';
import { ValidationService } from '../services/validation.service';

@Directive({
  selector: '[phonevalidator][ngModel]',
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: PhoneValidatorDirective,
      multi: true
    }
  ]
})
export class PhoneValidatorDirective implements Validator {
  validate(control: AbstractControl): ValidationErrors | null {
    throw new Error('Method not implemented.');
  }

  // validator: ValidatorFn;

  // constructor(private validationService: ValidationService) {
  //   this.validator = this.phoneValidator()
  // }
  // validate(c: FormControl) {
  //   return this.validator(c);
  // }
  // phoneValidator(): ValidatorFn {
  //   return (c: FormControl) => {
  //     let isValid = this.validationService.ValidPhoneNumber(c.value);

  //     if (isValid) {
  //       return null;
  //     } else {
  //       return {
  //         phonevalidator: {
  //           valid: false
  //         }
  //       };
  //     }

  //   }
  // }

}
