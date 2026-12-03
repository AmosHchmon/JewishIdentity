import { IActivity } from '../../../model/activity';
import { ActivityService } from './../../../services/activity.service';
import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { BaseForm } from 'app/core/abstract/base-form';
import { AlertService } from 'app/core/services/alert.service';
import { IDialogModel } from 'app/shared/models/dialog.model';

@Component({
  selector: 'app-dialog-activity',
  templateUrl: './dialog-activity.component.html',
  styleUrls: ['./dialog-activity.component.scss']
})
export class DialogActivityComponent extends BaseForm implements OnInit {

  constructor(@Inject(MAT_DIALOG_DATA) public data:IDialogModel<IActivity>,
    public dialogRef: MatDialogRef<DialogActivityComponent>,
    public activityService: ActivityService,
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
