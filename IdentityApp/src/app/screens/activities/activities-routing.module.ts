import { CalendarComponent } from './calendar/calendar.component';
import { ActivityDetailsComponent } from './activity-details/activity-details.component';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { WorkplanComponent } from './workplan/workplan.component';

const routes: Routes = [
  {
      path: '',
      redirectTo: 'calendar',
      pathMatch: 'full'
  },
  {
    path: 'activity',
    redirectTo: 'activity/',
    pathMatch: 'full',
  },
  {
    path: 'calendar',
    redirectTo: 'calendar/',
    pathMatch: 'full',
  },
  {
    path: "activity/:id",
    component: ActivityDetailsComponent,
  },
  {
      path: 'calendar/:state',
      component: CalendarComponent,
  },
  {
    path: 'workplan',
    component: WorkplanComponent,
},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ActivitiesRoutingModule { }
