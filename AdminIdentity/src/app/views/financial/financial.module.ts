import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FinancialRoutingModule } from './financial-routing.module';
import { CoreModule } from '@angular/flex-layout';
import { SharedMaterialModule } from 'app/shared/shared-material.module';
import { SharedThirdPartyModule } from 'app/shared/shared-third-party.module';
import { SharedModule } from 'app/shared/shared.module';
import { PendingStocksComponent } from './components/pending-stocks/pending-stocks.component';
import { HomeFinancialComponent } from './components/home-financial/home-financial.component';
import { ActivitiesStockComponent } from './components/activities-stock/activities-stock.component';
import { PaymentStockComponent } from './components/payment-stock/payment-stock.component';


@NgModule({
  declarations: [PendingStocksComponent, HomeFinancialComponent, ActivitiesStockComponent, PaymentStockComponent],
  imports: [
  CoreModule,
    SharedModule,
    SharedThirdPartyModule,
    SharedMaterialModule,
    CommonModule,
    FinancialRoutingModule,
  ]
})
export class FinancialModule { }
