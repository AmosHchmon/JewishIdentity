import { NgModule } from '@angular/core';
import { ValidationService } from './services/validation.service';
import { IdentityValidatorDirective } from './directives/identity-validator.directive';
import { PhoneValidatorDirective } from './directives/phone-validator.directive';
import { FileRequiredDirective } from './directives/file-reqired.directive';

@NgModule({
  exports: [IdentityValidatorDirective, PhoneValidatorDirective,FileRequiredDirective ],
  declarations: [IdentityValidatorDirective, PhoneValidatorDirective,FileRequiredDirective],
  providers: [ValidationService]
})
export class ValidationModule { 
}
