import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { BaseForm } from 'app/core/abstract/base-form';
import { AlertService } from 'app/core/services/alert.service';
import { IDialogModel } from 'app/shared/models/dialog.model';
import { AppContextService } from 'app/shared/services/app-context.service';
import { IActivityStock } from '../../model/ActivityStock';
import { ProjectManagerService } from '../../services/project-manager.service';

@Component({
  selector: 'app-dialog-stock-details',
  templateUrl: './dialog-stock-details.component.html',
  styleUrls: ['./dialog-stock-details.component.scss']
})
export class DialogStockDetailsComponent extends BaseForm implements OnInit {

  constructor(@Inject(MAT_DIALOG_DATA) public data:IDialogModel<IActivityStock>,
    public dialogRef: MatDialogRef<DialogStockDetailsComponent>,
    private projectManagerService: ProjectManagerService,
     public appCtx:AppContextService,
    public alertService: AlertService) { 
    super();
   }

  ngOnInit(): void {
  }

  async onCreateStock() {

    try {

      await this.projectManagerService.saveActivityStock(this.data.object, this.appCtx.SupplierConnectionId);
      
      this.dialogRef.close(this.data.object);
      
    } catch (error) {
      this.alertService.error(error);
    }

  }

}
