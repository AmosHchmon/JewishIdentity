import { Directive } from '@angular/core';
import {
  NG_VALIDATORS,
  UntypedFormControl,
  ValidatorFn,
  Validator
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

  validator: ValidatorFn;

  constructor(private validationService: ValidationService) {
    this.validator = this.phoneValidator()
  }
  validate(c: UntypedFormControl) {
    return this.validator(c);
  }
  phoneValidator(): ValidatorFn {
    return (c: UntypedFormControl) => {
      let isValid = this.validationService.ValidPhoneNumber(c.value);

      if (isValid) {
        return null;
      } else {
        return {
          phonevalidator: {
            valid: false
          }
        };
      }

    }
  }

}
