import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { BaseForm } from 'app/core/abstract/base-form';
import { AlertService } from 'app/core/services/alert.service';
import { IDialogModel } from 'app/shared/models/dialog.model';
import { IPeakEvent } from 'app/views/admin/model/peak-event';
import { PeakEventService } from 'app/views/admin/services/peak-event.service';

@Component({
  selector: 'app-dialog-peak-event',
  templateUrl: './dialog-peak-event.component.html',
  styleUrls: ['./dialog-peak-event.component.scss']
})
export class DialogPeakEventComponent extends BaseForm implements OnInit {

  constructor(@Inject(MAT_DIALOG_DATA) public data:IDialogModel<IPeakEvent>,
    public dialogRef: MatDialogRef<DialogPeakEventComponent>,
    public peakEventService: PeakEventService,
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

