import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgHttpLoaderModule } from 'ng-http-loader'; 
import { CurrencyMaskModule } from "ng2-currency-mask";

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    NgHttpLoaderModule.forRoot(),
  ],
  exports : [
    NgHttpLoaderModule,
    CurrencyMaskModule,
  ]
})
export class SharedThirdPartyModule { }
