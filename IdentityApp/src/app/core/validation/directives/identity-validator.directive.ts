import { Directive, Attribute, HostListener } from '@angular/core';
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
  selector: '[identityvalidator][ngModel]',
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: IdentityValidatorDirective,
      multi: true
    }
  ]
})
export class IdentityValidatorDirective implements Validator {
  validate(control: AbstractControl): ValidationErrors | null {
    throw new Error('Method not implemented.');
  }


  // validator: ValidatorFn;

  // constructor(private validationService: ValidationService) {
  //   this.validator = this.identityValidator()
  // }



  // validate(c: FormControl) {
  //   return this.validator(c);
  // }


  // identityValidator(): ValidatorFn {
  //   return (c: FormControl) => {
  //     let isValid = this.validationService.ValidIdentityNumber(c.value);

  //       if (isValid) {
  //         return null;
  //       } else {
  //         return {
  //           identityvalidator: {
  //             valid: false
  //           }
  //         };
  //       }

  //   }
  }









