import { NgModule } from '@angular/core';
import { CommonModule, registerLocaleData } from '@angular/common';

import { SupplierRoutingModule } from './supplier-routing.module';
import { SupplierProjectsComponent } from './components/supplier-projects/supplier-projects.component';
import { CoordinatorAssignComponent } from './components/coordinator-assign/coordinator-assign.component';
import { CoreModule } from 'app/core/core.module';
import { SharedMaterialModule } from 'app/shared/shared-material.module';
import { SharedThirdPartyModule } from 'app/shared/shared-third-party.module';
import { SharedModule } from 'app/shared/shared.module';
import { DialogAddCoordinatorComponent } from './components/coordinator-assign/dialog-add-coordinator/dialog-add-coordinator.component';
import { ApproveActivitiesComponent } from './components/approve-activities/approve-activities.component';
import { CoordinatorActivitiesComponent } from './components/coordinator-activities/coordinator-activities.component';
import { DialogCoordinatorActivitiesComponent } from './components/coordinator-activities/dialog-coordinator-activities/dialog-coordinator-activities.component';
import { FinancialReportedActivitiesComponent } from './components/financial-reported-activities/financial-reported-activities.component';
import { CoordinatorReportedActivitiesComponent } from './components/coordinator-reported-activities/coordinator-reported-activities.component';
// import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
// import { CalendarModule, DateAdapter } from 'angular-calendar';
import { SendActivitiesStockComponent } from './components/send-activities-stock/send-activities-stock.component';
import { DialogStockDetailsComponent } from './components/dialog-stock-details/dialog-stock-details.component';
import { HomeSupplierComponent } from './components/home-supplier/home-supplier.component';
import { StockActivitiesComponent } from './components/stock-activities/stock-activities.component';
import { StockActivitiesDetailsComponent } from './components/stock-activities-details/stock-activities-details.component';
import { AgmCoreModule } from '@agm/core';
import { environment } from 'environments/environment';
@NgModule({
  declarations: [SupplierProjectsComponent,
    CoordinatorAssignComponent,
    DialogAddCoordinatorComponent,
    ApproveActivitiesComponent,
    CoordinatorActivitiesComponent,
    CoordinatorReportedActivitiesComponent,
    FinancialReportedActivitiesComponent,
    DialogCoordinatorActivitiesComponent,
    DialogCoordinatorActivitiesComponent,
    SendActivitiesStockComponent,
    DialogStockDetailsComponent,
    HomeSupplierComponent,
    StockActivitiesComponent,
    StockActivitiesDetailsComponent,
  ],
  imports: [
    CoreModule,
    SharedModule,
    AgmCoreModule.forRoot({
      libraries: ['places'],
      apiKey: environment.googleApiKey,
      language: 'iw'
    }),
    // CalendarModule.forRoot({
    //   provide: DateAdapter,
    //   useFactory: adapterFactory,
    // }),
    SharedThirdPartyModule,
    SharedMaterialModule,
    CommonModule,
    SupplierRoutingModule
  ]
})
export class SupplierModule { }
