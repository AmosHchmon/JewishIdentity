import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing.module';
import {  ListComponent, MemberComponent, ProjectComponent, SupplierComponent } from './components';
import { SharedModule } from '../../shared/shared.module';
import { CoreModule } from '../../core/core.module';
import { SharedThirdPartyModule } from 'app/shared/shared-third-party.module';
import { SharedMaterialModule } from 'app/shared/shared-material.module';
import { DialogListitemComponent } from './components/list/dialog-listitem/dialog-listitem.component';
import { DialogListtypeComponent } from './components/list/dialog-listtype/dialog-listtype.component';
import { DialogProjectComponent } from './components/project/dialog-project/dialog-project.component';
import { DialogSupplierComponent } from './components/supplier/dialog-supplier/dialog-supplier.component';
import { DialogMemberComponent } from './components/member/dialog-member/dialog-member.component';
import { ActivityComponent } from './components/activity/activity.component';
import { DialogActivityComponent } from './components/activity/dialog-activity/dialog-activity.component';
import { PeakEventComponent } from './components/peak-event/peak-event.component';
import { DialogPeakEventComponent } from './components/peak-event/dialog-peak-event/dialog-peak-event.component';


@NgModule({
  declarations: [ProjectComponent, MemberComponent, SupplierComponent, ListComponent, DialogListitemComponent, DialogListtypeComponent, DialogProjectComponent, DialogSupplierComponent, DialogMemberComponent, ActivityComponent, DialogActivityComponent, PeakEventComponent, DialogPeakEventComponent],
    imports: [
    CoreModule,
    SharedModule,
    SharedThirdPartyModule,
    SharedMaterialModule,
    CommonModule,
    AdminRoutingModule
  ]
})
export class AdminModule { }
