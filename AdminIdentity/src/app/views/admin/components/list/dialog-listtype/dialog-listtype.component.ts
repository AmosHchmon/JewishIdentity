import { IListType } from 'app/shared/models/list-type';
import { ListService } from './../../../../../shared/services/data-service/list.service';
import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { AlertService } from 'app/core/services/alert.service';
import { IDialogModel } from 'app/shared/models/dialog.model';
import { BaseForm } from 'app/core/abstract/base-form';

@Component({
  selector: 'app-dialog-listtype',
  templateUrl: './dialog-listtype.component.html',
  styleUrls: ['./dialog-listtype.component.scss']
})
export class DialogListtypeComponent extends BaseForm implements OnInit {
  constructor(@Inject(MAT_DIALOG_DATA) public data:IDialogModel<IListType>,
    public dialogRef: MatDialogRef<DialogListtypeComponent>,
    public listService: ListService,
     public alertService: AlertService) {
       super()
   }

  ngOnInit(): void {
  }

  async onListTypeSave(){

    try {
     this.dialogRef.close(this.data.object);
    } catch (error) {
      this.alertService.error(error);
    }

  }

}
