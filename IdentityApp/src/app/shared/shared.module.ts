import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UiComponentsModule } from './ui-components/ui-components.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
import { CalendarModule, DateAdapter } from 'angular-calendar';
import { ActivitiesCalendarViewComponent } from './components/activities-calendar-view/activities-calendar-view.component';
import { AgmCoreModule } from '@agm/core';
import { environment } from 'src/environments/environment';


@NgModule({
  declarations: [
    ActivitiesCalendarViewComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    CalendarModule.forRoot({
      provide: DateAdapter,
      useFactory: adapterFactory,
    }),
    AgmCoreModule.forRoot({
      libraries: ['places'],
      apiKey: environment.googleApiKey,
      language: 'iw'
    }),
    UiComponentsModule
  ],
  exports:[
    AgmCoreModule,
    UiComponentsModule,
    FormsModule,
    ReactiveFormsModule,
    CalendarModule,
    ActivitiesCalendarViewComponent
  ]
})
export class SharedModule { }
