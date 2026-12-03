import { ActivityDetailsComponent } from './app-components/activity-details/activity-details.component';
import { RouterModule } from '@angular/router';
import { ConnectionDetailsComponent } from './app-components/connection-details/connection-details.component';
import { NgModule } from '@angular/core';
import { CommonModule, registerLocaleData } from '@angular/common';
import { AgmCoreModule } from '@agm/core';
import { environment } from 'environments/environment';

// SERVICES
import { ThemeService } from './services/theme.service';
import { NavigationService } from "./services/navigation.service";
import { RoutePartsService } from './services/route-parts.service';
import { AuthGuard } from './guards/auth.guard';
import { UserRoleGuard } from './guards/user-role.guard';
import { AppConfirmService } from './services/app-confirm/app-confirm.service';
import { AppLoaderService } from './services/app-loader/app-loader.service';
import { LayoutModule } from '@angular/cdk/layout'

import { SharedComponentsModule } from './components/shared-components.module';
import { SharedPipesModule } from './pipes/shared-pipes.module';
import { SharedDirectivesModule } from './directives/shared-directives.module';
import { FormsModule } from '@angular/forms';
import { FileUploadModule } from './file-upload/file-upload.module';
import { ConnectionDetailsPanelComponent } from 'app/views/planning/components/connection-details-panel/connection-details-panel.component';
import { ActivityConditionsComponent } from './app-components/activity-conditions/activity-conditions.component';
import { ActivitiesCalendarViewComponent } from './app-components/activities-calendar-view/activities-calendar-view.component';
import localeHe from '@angular/common/locales/he';
import { CalendarModule, DateAdapter } from 'angular-calendar';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
import { SharedMaterialModule } from './shared-material.module';
import { CurrencyMaskModule } from 'ng2-currency-mask';


registerLocaleData(localeHe);
@NgModule({
  imports: [
  CommonModule,
    SharedComponentsModule,
    SharedPipesModule,
    SharedDirectivesModule,
    SharedMaterialModule,
    CurrencyMaskModule,
    FileUploadModule,
    FormsModule,
    LayoutModule,
    RouterModule,
    CalendarModule.forRoot({
      provide: DateAdapter,
      useFactory: adapterFactory,
    }),
    AgmCoreModule.forRoot({
      libraries: ['places'],
      apiKey: environment.googleApiKey,
      language: 'iw'
    }),
  ],
  providers: [
    ThemeService,
    NavigationService,
    RoutePartsService,
    AuthGuard,
    UserRoleGuard,
    AppConfirmService,
    AppLoaderService
  ],
  exports: [
    SharedComponentsModule,
    SharedPipesModule,
    SharedDirectivesModule,
    FileUploadModule,
    FormsModule,
    LayoutModule,
    ConnectionDetailsPanelComponent,
    ActivityConditionsComponent,
    ActivitiesCalendarViewComponent,
    ConnectionDetailsComponent,
    ActivityDetailsComponent
  ],
  declarations: [
    ConnectionDetailsPanelComponent,
    ActivityConditionsComponent,
    ActivitiesCalendarViewComponent,
    ConnectionDetailsComponent,
     ActivityDetailsComponent
  ]
})
export class SharedModule { }
