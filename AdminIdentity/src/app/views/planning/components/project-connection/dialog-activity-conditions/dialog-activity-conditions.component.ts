import { BaseForm } from 'app/core/abstract/base-form';
import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { enmListType } from 'app/core/enums/list-type.enum';
import { AlertService } from 'app/core/services/alert.service';
import { IDialogModel } from 'app/shared/models/dialog.model';
import { IListItem } from 'app/shared/models/list-item';
import { ListService } from 'app/shared/services/data-service/list.service';
import { DialogActivityComponent } from 'app/views/admin/components/activity/dialog-activity/dialog-activity.component';
import { IConnectionActivity } from 'app/views/planning/model/connection-activity';
import { IConnectionActivityCondition } from 'app/views/planning/model/connection-activity-condition';
import { SupplierConnectionService } from 'app/views/planning/services/supplier-connection.service';
import * as _ from 'lodash';

@Component({
  selector: 'app-dialog-activity-conditions',
  templateUrl: './dialog-activity-conditions.component.html',
  styleUrls: ['./dialog-activity-conditions.component.scss']
})
export class DialogActivityConditionsComponent extends BaseForm implements OnInit  {
public activityTypes :Array<IListItem> = [];
public activityConditions :Array<IConnectionActivityCondition> = []
public currentActivityCondition:IConnectionActivityCondition = {};
  
  constructor(@Inject(MAT_DIALOG_DATA) public data:IDialogModel<IConnectionActivity>,
  public dialogRef: MatDialogRef<DialogActivityConditionsComponent>,
  public supplierConnectionService: SupplierConnectionService,
  public listService: ListService,
   public alertService: AlertService) {
    super();
  }

  async ngOnInit() {

    try {

      this.activityTypes = await this.listService.GetListByType(enmListType.ActivityConditionType);

      this.activityConditions = await this.supplierConnectionService.getConnectionConditionsActivities(this.data.object.Id);
      
    } catch (error) {
      this.alertService.error(error);
    }
  }

  async onItemSave(){
    try {

      this.currentActivityCondition.ConnectionActivityId = this.data.object.Id;

      this.currentActivityCondition = await this.supplierConnectionService.createConditionActivity(this.currentActivityCondition);

      this.activityConditions.push(Object.create(this.currentActivityCondition));

      this.currentActivityCondition = {};
    } catch (error) {
      this.alertService.error(error);
    }
  }

  async onDeleteItem(condition:IConnectionActivityCondition){
    try {
      
      await this.supplierConnectionService.deleteConditionActivity(condition.Id);

       _.remove(this.activityConditions, (x: IConnectionActivityCondition) => x.Id === condition.Id);

    } catch (error) {
      this.alertService.error(error);
    }
  }

}
