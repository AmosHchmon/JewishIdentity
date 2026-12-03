import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { BaseForm } from 'app/core/abstract/base-form';
import { AlertService } from 'app/core/services/alert.service';
import { IDialogModel } from 'app/shared/models/dialog.model';
import { IProject } from 'app/views/admin/model/project';
import { ProjectService } from 'app/views/admin/services/project.service';

@Component({
  selector: 'app-dialog-project',
  templateUrl: './dialog-project.component.html',
  styleUrls: ['./dialog-project.component.scss']
})
export class DialogProjectComponent  extends BaseForm implements OnInit {

  constructor(@Inject(MAT_DIALOG_DATA) public data:IDialogModel<IProject>,
    public dialogRef: MatDialogRef<DialogProjectComponent>,
    public projectService: ProjectService,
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