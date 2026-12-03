import { UiComponentsModule } from './../shared/ui-components/ui-components.module';
import { LayoutContainerComponent } from './layout-container/layout-container.component';
import { TopMenuComponent } from './top-menu/top-menu.component';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContentComponent } from './content/content.component';
import { LaunchMenuComponent } from './launch-menu/launch-menu.component';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../shared/shared.module';
import { SessionLayoutComponent } from './session-layout/session-layout.component';
import { AppLayoutComponent } from './app-layout/app-layout.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';



@NgModule({
  declarations: [
    ContentComponent,
    LaunchMenuComponent,
    TopMenuComponent,
    LayoutContainerComponent,
    SessionLayoutComponent,
    AppLayoutComponent
  ],
  exports :[
    LayoutContainerComponent,
  ],
  imports: [
    CommonModule,
    RouterModule,
    SharedModule,
    BrowserAnimationsModule
  ]
})
export class LayoutModule { }
