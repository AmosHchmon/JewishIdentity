import { BaseForm } from 'app/core/abstract/base-form';
import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { AlertService } from 'app/core/services/alert.service';
import { IDialogModel } from 'app/shared/models/dialog.model';
import { ddlListItem } from 'app/shared/models/drop-down-item';
import { ListService } from 'app/shared/services/data-service/list.service';
import { DialogActivityComponent } from 'app/views/admin/components/activity/dialog-activity/dialog-activity.component';
import { IConnectionActivity } from 'app/views/planning/model/connection-activity';
import { SupplierConnectionService } from 'app/views/planning/services/supplier-connection.service';
@Component({
  selector: 'app-dialog-connection-activity',
  templateUrl: './dialog-connection-activity.component.html',
  styleUrls: ['./dialog-connection-activity.component.scss']
})
export class DialogConnectionActivityComponent extends BaseForm implements OnInit {
  public activitiesList: Array<ddlListItem> = [];
  constructor(@Inject(MAT_DIALOG_DATA) public data:IDialogModel<IConnectionActivity>,
  public dialogRef: MatDialogRef<DialogActivityComponent>,
  public supplierConnectionService: SupplierConnectionService,
  public listService: ListService,
   public alertService: AlertService) {
    super();
  }

  async ngOnInit(){

    try {
      this.activitiesList = await this.listService.getActivitiesList();
    } catch (error) {
      this.alertService.error(error);
    }

  }

  async onItemSave(){

    try {
     this.dialogRef.close(this.data.object);
    } catch (error) {
      this.alertService.error(error);
    }

  }

}
