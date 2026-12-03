import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { IConnectionActivityCondition } from 'app/views/planning/model/connection-activity-condition';
import { SupplierConnectionService } from 'app/views/planning/services/supplier-connection.service';

@Component({
  selector: 'app-activity-conditions',
  templateUrl: './activity-conditions.component.html',
  styleUrls: ['./activity-conditions.component.scss']
})
export class ActivityConditionsComponent implements OnInit {

  @Input() ConnectionActivityId:number;
  @Output() ConditionsList:EventEmitter<Array<IConnectionActivityCondition>> = new EventEmitter<any>() ;
  public activityConditions :Array<IConnectionActivityCondition> = []

  constructor(private supplierConnectionService: SupplierConnectionService) { }

  async ngOnInit() {
    
    this.activityConditions  = await this.supplierConnectionService.getConnectionConditionsActivities(this.ConnectionActivityId);

    this.ConditionsList.emit(this.activityConditions);

  }

}
