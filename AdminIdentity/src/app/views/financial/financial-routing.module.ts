import { PaymentStockComponent } from './components/payment-stock/payment-stock.component';
import { ActivitiesStockComponent } from './components/activities-stock/activities-stock.component';
import { HomeFinancialComponent } from './components/home-financial/home-financial.component';
import { PendingStocksComponent } from './components/pending-stocks/pending-stocks.component';
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

const routes: Routes = [
   {
      path: '',
      redirectTo: 'home',
      pathMatch: 'full'
  },
  {
      path: 'pending-stocks',
      component: PendingStocksComponent,
      data: { breadcrumb: 'מאגרי פעילויות לאישור' }
  },
   {
      path: 'activities-stock',
      component: ActivitiesStockComponent,
      data: { breadcrumb: 'פירוט פעילויות למאגר' }
  },
   {
      path: 'payment-stock',
      component: PaymentStockComponent,
      data: { breadcrumb: 'אישור תשלום למאגר' }
  },
  {
      path: 'home',
      component: HomeFinancialComponent,
      data: { breadcrumb: 'דף בית חשבות' }
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FinancialRoutingModule { }
