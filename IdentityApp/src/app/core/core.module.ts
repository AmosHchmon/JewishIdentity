import { NgModule } from '@angular/core';
import { ConfigurationService } from './services/configuration.service';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { TrimPipe } from './pipes/trim';
import { ValidationModule } from './validation/validation.module';
import { ErrorServerInterceptor } from './interceptors/error-server-interceptor.service';
import { AlertService } from './services/alert.service';
import { ValidFormDirective } from './validation/directives/valid-form.directive';
import { MatConvertTimezoneDirective } from './directives/mat-convert-timezone.directive';
import { MAT_DATE_LOCALE } from '@angular/material/core';
import { ToastrModule } from 'ngx-toastr';
import { BrowserModule } from '@angular/platform-browser';
import { TokenInterceptor } from './interceptors/token-interceptor.service';

@NgModule({
  imports: [
    ValidationModule,
    ToastrModule.forRoot(),
    HttpClientModule,
  ],
  exports: [
    ValidationModule,
    ValidFormDirective,
    MatConvertTimezoneDirective,
  ],
  declarations: [TrimPipe, ValidFormDirective,MatConvertTimezoneDirective],
  providers: [
    AlertService,
    ConfigurationService,
    {
      provide: HTTP_INTERCEPTORS,
      useClass: ErrorServerInterceptor,
      multi: true
    },
     {
      provide: HTTP_INTERCEPTORS,
      useClass: TokenInterceptor,
      multi: true
    },
     { provide: MAT_DATE_LOCALE, useValue: 'he-IL' },
  ]
})
export class CoreModule {
}
