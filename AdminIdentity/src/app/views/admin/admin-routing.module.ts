import { PeakEventComponent } from './components/peak-event/peak-event.component';
import { ListComponent } from './components/list/list.component';
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { MemberComponent } from './components/member/member.component';
import { ProjectComponent } from './components/project/project.component';
import { SupplierComponent } from './components/supplier/supplier.component';
import { ActivityComponent } from './components/activity/activity.component';
import { AuthGuard } from 'app/shared/guards/auth.guard';

const routes: Routes = [
  {
      path: '',
      redirectTo: 'project',
      pathMatch: 'full'
  },
  {
      path: 'project',
      component: ProjectComponent,
      data: { breadcrumb: 'פרויקטים' }
  },
  {
      path: 'member',
      component: MemberComponent,
      data: { breadcrumb: 'משתמשים' }
  },
  {
      path: 'supplier',
      component: SupplierComponent,
      data: { breadcrumb: 'ספקים'}
  },
  {
    path: 'list',
    component: ListComponent,
    data: { breadcrumb: 'רשימות'}
  },
  {
    path: 'activities',
    component: ActivityComponent,
    data: { breadcrumb: 'פעילויות'}
  },
  {
    path: 'events',
    component: PeakEventComponent,
    data: { breadcrumb: 'אירועי שיא'}
  }
];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
