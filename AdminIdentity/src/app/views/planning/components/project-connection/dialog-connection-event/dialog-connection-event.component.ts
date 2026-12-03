import { BaseForm } from 'app/core/abstract/base-form';
import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { AlertService } from 'app/core/services/alert.service';
import { IDialogModel } from 'app/shared/models/dialog.model';
import { ddlListItem } from 'app/shared/models/drop-down-item';
import { ListService } from 'app/shared/services/data-service/list.service';
import { IConnectionPeakEvent } from 'app/views/planning/model/connection-peak-event';
import { SupplierConnectionService } from 'app/views/planning/services/supplier-connection.service';

@Component({
  selector: 'app-dialog-connection-event',
  templateUrl: './dialog-connection-event.component.html',
  styleUrls: ['./dialog-connection-event.component.scss']
})
export class DialogConnectionEventComponent extends BaseForm implements OnInit {
  public eventsList: Array<ddlListItem> = [];

  constructor(@Inject(MAT_DIALOG_DATA) public data:IDialogModel<IConnectionPeakEvent>,
  public dialogRef: MatDialogRef<DialogConnectionEventComponent>,
  public supplierConnectionService: SupplierConnectionService,
  public listService: ListService,
   public alertService: AlertService) {
     super();
    }

  async ngOnInit(){

    try {
      this.eventsList = await this.listService.getEventList();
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
