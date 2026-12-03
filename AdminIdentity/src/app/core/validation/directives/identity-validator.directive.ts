import { Directive, Attribute, HostListener } from '@angular/core';
import {
  NG_VALIDATORS,
  UntypedFormControl,
  ValidatorFn,
  Validator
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

  
  validator: ValidatorFn;

  constructor(private validationService: ValidationService) {
    this.validator = this.identityValidator()
  }

 

  validate(c: UntypedFormControl) {
    return this.validator(c);
  }


  identityValidator(): ValidatorFn {
    return (c: UntypedFormControl) => {
      let isValid = this.validationService.ValidIdentityNumber(c.value);
      
        if (isValid) {
          return null;
        } else {
          return {
            identityvalidator: {
              valid: false
            }
          };
        }
        
    }
  }



}






