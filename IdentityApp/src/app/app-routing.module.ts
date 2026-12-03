import { AppLayoutComponent } from './layout/app-layout/app-layout.component';
import { SessionLayoutComponent } from './layout/session-layout/session-layout.component';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './shared/auth/auth-guard.service';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: '',
    component: SessionLayoutComponent,
    children: [
      {
        path: 'account',
        loadChildren: () => import('./screens/account/account.module').then(m => m.AccountModule),
      }
    ]
  },
  {
    path: '',
    component: AppLayoutComponent,
    canActivate: [AuthGuard],
    children: [
      {
        canActivateChild: [AuthGuard],
        path: 'home',
        loadChildren: () => import('./screens/home/home.module').then(m => m.HomeModule),
      },
      {
        canActivateChild: [AuthGuard],
        path: 'activities',
        loadChildren: () => import('./screens/activities/activities.module').then(m => m.ActivitiesModule),
      }
    ]
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes,{ useHash: true})],
  exports: [RouterModule]
})
export class AppRoutingModule { }
