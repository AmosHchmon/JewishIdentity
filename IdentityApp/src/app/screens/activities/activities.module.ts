import { SharedModule } from 'src/app/shared/shared.module';
import { CalendarComponent } from './calendar/calendar.component';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ActivitiesRoutingModule } from './activities-routing.module';
import { ActivityDetailsComponent } from './activity-details/activity-details.component';
import { CoreModule } from 'src/app/core/core.module';
import { WorkplanComponent } from './workplan/workplan.component';


@NgModule({
  declarations: [
    ActivityDetailsComponent,
    CalendarComponent,
    WorkplanComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    CoreModule,
    ActivitiesRoutingModule
  ]
})
export class ActivitiesModule { }
