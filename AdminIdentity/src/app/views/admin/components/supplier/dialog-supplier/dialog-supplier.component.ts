import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { BaseForm } from 'app/core/abstract/base-form';
import { AlertService } from 'app/core/services/alert.service';
import { IDialogModel } from 'app/shared/models/dialog.model';
import { ISupplier } from 'app/views/admin/model/supplier';
import { SupplierService } from 'app/views/admin/services/supplier.service';

@Component({
  selector: 'app-dialog-supplier',
  templateUrl: './dialog-supplier.component.html',
  styleUrls: ['./dialog-supplier.component.scss']
})
export class DialogSupplierComponent extends BaseForm implements OnInit {

  constructor(@Inject(MAT_DIALOG_DATA) public data:IDialogModel<ISupplier>,
    public dialogRef: MatDialogRef<DialogSupplierComponent>,
    public supplierService: SupplierService,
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
