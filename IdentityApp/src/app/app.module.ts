import { HomePageComponent } from './screens/home/home-page/home-page.component';
import { CalendarComponent } from './screens/activities/calendar/calendar.component';
import { SharedModule } from './shared/shared.module';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgHttpLoaderModule } from 'ng-http-loader';
import { LayoutModule } from './layout/layout.module';
import { CoreModule } from './core/core.module';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
import { CalendarModule, DateAdapter } from 'angular-calendar';
import { registerLocaleData } from '@angular/common';
import localeHe from '@angular/common/locales/he';
import { ToastrModule } from 'ngx-toastr';
import {LayoutModule as mdLayout} from '@angular/cdk/layout';

registerLocaleData(localeHe);

@NgModule({
  declarations: [
    AppComponent,
  ],
  imports: [
    BrowserModule,
    CoreModule,
    SharedModule,
    LayoutModule,
    mdLayout,
    AppRoutingModule,
    BrowserAnimationsModule,
    NgHttpLoaderModule.forRoot(),
    ToastrModule.forRoot({
      timeOut: 10000,
      positionClass: 'toast-center-center',
      preventDuplicates: true,
    }),
  ],
  exports:[
    SharedModule,
    CalendarModule
  ],
  providers: [
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
