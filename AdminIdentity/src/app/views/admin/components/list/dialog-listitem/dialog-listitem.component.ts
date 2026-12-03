import { IListItem } from 'app/shared/models/list-item';
import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { AlertService } from 'app/core/services/alert.service';
import { IDialogModel } from 'app/shared/models/dialog.model';
import { ListService } from 'app/shared/services/data-service/list.service';
import { DialogListtypeComponent } from '../dialog-listtype/dialog-listtype.component';
import { BaseForm } from 'app/core/abstract/base-form';

@Component({
  selector: 'app-dialog-listitem',
  templateUrl: './dialog-listitem.component.html',
  styleUrls: ['./dialog-listitem.component.scss']
})
export class DialogListitemComponent extends BaseForm implements OnInit {
  constructor(@Inject(MAT_DIALOG_DATA) public data:IDialogModel<IListItem>,
    public dialogRef: MatDialogRef<DialogListitemComponent>,
    public listService: ListService,
     public alertService: AlertService) {
      super()
   }

  ngOnInit(): void {
  }

  async onItemSave(){

    try {
     this.dialogRef.close(this.data.object);
    } catch (error) {
      this.alertService.error(error);
    }

  }

}
