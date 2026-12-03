import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PlanningRoutingModule } from './planning-routing.module';
import { CoreModule } from 'app/core/core.module';
import { SharedMaterialModule } from 'app/shared/shared-material.module';
import { SharedThirdPartyModule } from 'app/shared/shared-third-party.module';
import { SharedModule } from 'app/shared/shared.module';
import { ProjectConnectionComponent } from './components/project-connection/project-connection.component';
import { ProjectConnectionListComponent } from './components/project-connection-list/project-connection-list.component';
import { DialogConnectionActivityComponent } from './components/project-connection/dialog-connection-activity/dialog-connection-activity.component';
import { DialogConnectionEventComponent } from './components/project-connection/dialog-connection-event/dialog-connection-event.component';
import { DialogActivityConditionsComponent } from './components/project-connection/dialog-activity-conditions/dialog-activity-conditions.component';
import { ConnectionActivitiesComponent } from './components/connection-activities/connection-activities.component';
import { FinancialApproveActivitiesComponent } from './components/financial-approve-activities/financial-approve-activities.component';
import { PaymentConfirmActivitiesComponent } from './components/payment-confirm-activities/payment-confirm-activities.component';
import { ConnectionStocksComponent } from './components/connection-stocks/connection-stocks.component';
import { StockApproveActivitesComponent } from './components/stock-approve-activites/stock-approve-activites.component';
import { StockPaymentActivitiesComponent } from './components/stock-payment-activities/stock-payment-activities.component';
import { HomePlanningComponent } from './components/home-planning/home-planning.component';
import { WorkplanActivitiesComponent } from './components/workplan-activities/workplan-activities.component';


@NgModule({
  declarations: [ProjectConnectionComponent,
    ProjectConnectionListComponent,
    DialogConnectionActivityComponent,
    DialogConnectionEventComponent,
    DialogActivityConditionsComponent,
    ConnectionActivitiesComponent,
    FinancialApproveActivitiesComponent,
    PaymentConfirmActivitiesComponent,
    ConnectionStocksComponent,
    StockApproveActivitesComponent,
    StockPaymentActivitiesComponent,
    WorkplanActivitiesComponent,
    HomePlanningComponent],
  imports: [
    CoreModule,
    SharedModule,
    SharedThirdPartyModule,
    SharedMaterialModule,
    CommonModule,
    PlanningRoutingModule
  ],
})
export class PlanningModule { }
