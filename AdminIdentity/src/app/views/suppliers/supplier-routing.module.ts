import { StockActivitiesDetailsComponent } from './components/stock-activities-details/stock-activities-details.component';
import { StockActivitiesComponent } from './components/stock-activities/stock-activities.component';
import { HomeSupplierComponent } from './components/home-supplier/home-supplier.component';
import { FinancialReportedActivitiesComponent } from './components/financial-reported-activities/financial-reported-activities.component';
import { ApproveActivitiesComponent } from './components/approve-activities/approve-activities.component';
import { CoordinatorActivitiesComponent } from './components/coordinator-activities/coordinator-activities.component';
import { CoordinatorAssignComponent } from './components/coordinator-assign/coordinator-assign.component';
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { SupplierProjectsComponent } from './components/supplier-projects/supplier-projects.component';
import { CoordinatorReportedActivitiesComponent } from './components/coordinator-reported-activities/coordinator-reported-activities.component';
import { SendActivitiesStockComponent } from './components/send-activities-stock/send-activities-stock.component';

const routes: Routes = [
  {
      path: '',
      redirectTo: 'supplier-project',
      pathMatch: 'full'
  },
  {
      path: 'home',
      component: HomeSupplierComponent,
      data: { breadcrumb: 'דף בית ספק' }
  },
  {
    path: 'supplier-project',
    component: SupplierProjectsComponent,
    data: { breadcrumb: 'פרויקטים'}
  },
  {
    path: 'stocks',
    component: SendActivitiesStockComponent,
    data: { breadcrumb: 'ריכוז פעילות לשידור'}
  },
  {
    path: 'coordinator-assign',
    component: CoordinatorAssignComponent,
    data: { breadcrumb: 'שיבוץ רכזים'}
  },
  {
    path: 'coordinator-activities',
    component: CoordinatorActivitiesComponent,
    data: { breadcrumb: 'פעילויות לרכז'}
  },
  {
    path: 'approved-activities',
    component: ApproveActivitiesComponent,
    data: { breadcrumb: 'פעילויות לאישור'}
  },
  {
    path: 'reported-activities',
    component: FinancialReportedActivitiesComponent,
    data: { breadcrumb: 'העברת פעילויות לתשלום'}
  },
  {
    path: 'coordinator-reported-activities',
    component: CoordinatorReportedActivitiesComponent,
    data: { breadcrumb: 'פעילויות לתשלום'}
  },
  {
    path: 'stock-activities',
    component: StockActivitiesComponent,
    data: { breadcrumb: 'פעילויות למאגר'}
  },
  {
    path: 'stock-activities-details',
    component: StockActivitiesDetailsComponent,
    data: { breadcrumb: 'פירוט פעילויות למאגר'}
  },
// {
  //   path: 'calendar-view',
  //   component: ActivitiesCalendarViewComponent,
  //   data: { breadcrumb: 'פעילויות בתצוגת יומן'}
  // },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SupplierRoutingModule { }
