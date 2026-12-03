import { HomePlanningComponent } from './components/home-planning/home-planning.component';
import { FinancialApproveActivitiesComponent } from './components/financial-approve-activities/financial-approve-activities.component';
import { ConnectionActivitiesComponent } from './components/connection-activities/connection-activities.component';
import { ProjectConnectionListComponent } from './components/project-connection-list/project-connection-list.component';
import { ProjectConnectionComponent } from './components/project-connection/project-connection.component';
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { PaymentConfirmActivitiesComponent } from './components/payment-confirm-activities/payment-confirm-activities.component';
import { ConnectionStocksComponent } from './components/connection-stocks/connection-stocks.component';
import { StockApproveActivitesComponent } from './components/stock-approve-activites/stock-approve-activites.component';
import { StockPaymentActivitiesComponent } from './components/stock-payment-activities/stock-payment-activities.component';
import { WorkplanActivitiesComponent } from './components/workplan-activities/workplan-activities.component';

const routes: Routes = [
  {
      path: '',
      redirectTo: 'home',
      pathMatch: 'full'
  },
  {
      path: 'home',
      component: HomePlanningComponent,
      data: { breadcrumb: 'דף בית מנהלת' }
  },
  {
      path: 'connection-list',
      component: ProjectConnectionListComponent,
      data: { breadcrumb: 'התקשרויות ספק לפרויקט' }
  },
  {
      path: 'connection',
      component: ProjectConnectionComponent,
      data: { breadcrumb: 'התקשרות ספק לפרויקט' }
  },
  // {
  //     path: 'connection-activities',
  //     component: ConnectionActivitiesComponent,
  //     data: { breadcrumb: 'פעילויות להתקשרות' }
  // },
  // {
  //     path: 'financial-approved',
  //     component: FinancialApproveActivitiesComponent,
  //     data: { breadcrumb: 'אישור כספי לפעילויות' }
  // },
  // {
  //   path: 'payment-confirm-activities',
  //   component: PaymentConfirmActivitiesComponent,
  //   data: { breadcrumb: 'אישור פעילויות לתשלום'}
  // },
  {
      path: 'workplan-activities',
      component: WorkplanActivitiesComponent,
      data: { breadcrumb: 'פעילויות להתקשרות' }
  },
  
  {
    path: 'connection-stocks',
    component: ConnectionStocksComponent,
    data: { breadcrumb: 'ריכוז פעילויות לאישור'}
  }, 
  {
    path: 'approve-stock',
    component: StockApproveActivitesComponent,
    data: { breadcrumb: 'פעילויות לאישור חשבות'}
  },
  {
    path: 'payment-stock',
    component: StockPaymentActivitiesComponent,
    data: { breadcrumb: 'העברה לתשלום ריכוז פעילויות'}
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PlanningRoutingModule { }
