import { NgModule } from '@angular/core';
import { ValidationService } from './services/validation.service';
import { IdentityValidatorDirective } from './directives/identity-validator.directive';
import { PhoneValidatorDirective } from './directives/phone-validator.directive';

@NgModule({
  exports: [IdentityValidatorDirective, PhoneValidatorDirective ],
  declarations: [IdentityValidatorDirective, PhoneValidatorDirective],
  providers: [ValidationService]
})
export class ValidationModule { 
}
