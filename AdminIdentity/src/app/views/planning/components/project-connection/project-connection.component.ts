import { TabActivityState } from './../../enum/tab-activity-state.enum';
import { BaseForm } from 'app/core/abstract/base-form';
import { ListService } from 'app/shared/services/data-service/list.service';
import { ISupplierConnection } from '../../model/supplier-conection';
import { SupplierConnectionService } from '../../services/supplier-connection.service';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { AlertService } from 'app/core/services/alert.service';
import { LayoutService } from 'app/shared/services/layout.service';
import { enmFormMode } from 'app/core/enums/form-mode.enum';
import { ActivatedRoute, Router} from '@angular/router';
import { ddlListItem } from 'app/shared/models/drop-down-item';
import { AlertType } from 'app/core/enums/alert.enum';
import { DialogMessage } from 'app/core/static/messages';
import { DialogConnectionActivityComponent } from './dialog-connection-activity/dialog-connection-activity.component';
import { IConnectionActivity } from '../../model/connection-activity';
import * as _ from 'lodash';
import { DialogConnectionEventComponent } from './dialog-connection-event/dialog-connection-event.component';
import { IConnectionPeakEvent } from '../../model/connection-peak-event';
import { DialogActivityConditionsComponent } from './dialog-activity-conditions/dialog-activity-conditions.component';
import { IConnectionActivityCondition } from '../../model/connection-activity-condition';

@Component({
  selector: 'app-project-connection',
  templateUrl: './project-connection.component.html',
  styleUrls: ['./project-connection.component.scss']
})
export class ProjectConnectionComponent extends BaseForm implements OnInit {

  @ViewChild('activitySort') activitySort: MatSort
  @ViewChild('eventSort') eventSort: MatSort
  @ViewChild('activityPaginator') activityPaginator: MatPaginator;
  @ViewChild('eventPaginator') eventPaginator: MatPaginator;

  public activityDisplayColumns = ['ActivityName','UnitCost','Total','Conditions','Used','actions'];

  public eventDisplayColumns = ['PeakEventName','Budget','Used','Remind','actions'];

  public activitiesDS: MatTableDataSource<IConnectionActivity>;
  public eventsDS: MatTableDataSource<IConnectionPeakEvent>;

  public activitiesList: Array<IConnectionActivity> = [];
  public eventsList: Array<IConnectionPeakEvent> = [];


  public formMode:enmFormMode | number;
  public connectionId:string;
  public connectionDetails:ISupplierConnection = {};
  public projectList: Array<ddlListItem> = [];
  public supplierList: Array<ddlListItem> = [];
  public managerList: Array<ddlListItem> = [];
  public tabSelected:TabActivityState = TabActivityState.Activity;
  public ActivitiesTotal:number;
  public EventsTotal:number;

  

  constructor(private supplierConnectionService: SupplierConnectionService,
    private alertService: AlertService,
     public layoutService :LayoutService ,
     public listService: ListService,
     public route:ActivatedRoute,
     public router:Router,
      public dialog: MatDialog) {
      super()
     }

    

  async ngOnInit() {

    try {

      
      this.formMode = parseInt(this.route.snapshot.queryParamMap.get("mode"));

      await this.initLists();

      this.connectionId = this.route.snapshot.queryParamMap.get("id");

      if (this.connectionId) {
        
        this.connectionDetails = await this.supplierConnectionService.getSupplierConnection(this.connectionId);

        await this.loadActivitiesData();

        await this.loadEventData();
      } 

    } catch (e) {
      this.alertService.error(e);
    }
  }

  async loadActivitiesData() {

    this.activitiesList = await this.supplierConnectionService.getConnectionActivities(this.connectionDetails.Id);

    this.activitiesDS = new MatTableDataSource(this.activitiesList);

    this.activitiesDS.sort = this.activitySort;

    this.activitiesDS.paginator = this.activityPaginator;

    this.setActivitiesTotalRecords();

    this.checkValidBudgetFrame();

  }

  async loadEventData() {

    this.eventsList = await this.supplierConnectionService.getConnectionEvents(this.connectionDetails.Id);

    this.eventsDS = new MatTableDataSource(this.eventsList);

    this.eventsDS.sort = this.eventSort;

    this.eventsDS.paginator = this.eventPaginator;

    this.setEventsTotalRecords();

    this.checkValidBudgetFrame();

  }

  private checkValidBudgetFrame(){

    if(this.formMode == 0)
        return true;
        
    if(this.connectionDetails.BudgetFrame < (this.EventsTotal + this.ActivitiesTotal + this.connectionDetails.AdvertisingMarketingBudget)){
      this.alertService.alert(AlertType.Warning, {
        ClientMessage: DialogMessage.BudgetException,
      });
    }

    if(this.connectionDetails.PeakEventBudget < this.EventsTotal){
      this.alertService.alert(AlertType.Warning, {
        ClientMessage: DialogMessage.BudgetEventsException,
      });
    }

  }

  
  //#region [events]
  async onSaveConnectionDetails(){

   try {
    
    if(this.connectionDetails.Id)
    {

      this.connectionDetails = await this.supplierConnectionService.updateSupplierConnection(this.connectionDetails);  

    }
    else{

      this.connectionDetails = await this.supplierConnectionService.createSupplierConnection(this.connectionDetails);

    }

    this.alertService.alert(AlertType.Success, {
      ClientMessage: DialogMessage.SuccessSave,
    });

    this.checkValidBudgetFrame();

   } catch (error) {
    this.alertService.error(error);
   }

  }

   async onAddActivity() {

    try {

      if(!this.connectionDetails.Id)
      {
        this.connectionDetails = await this.supplierConnectionService.createSupplierConnection(this.connectionDetails);
      }

      const connectionActivity:IConnectionActivity = {
        SupplierConnectionId : this.connectionDetails.Id
      }

      const dialogRef = this.dialog.open(DialogConnectionActivityComponent, {
        disableClose: true,
        width: this.layoutService.IsXLarge ? '50%' : '70%',
        height: this.layoutService.IsXLarge ? '40%' : '70%',
        data: {
          object: connectionActivity
        }
      });

      dialogRef.afterClosed().subscribe(async (result: IConnectionActivity) => {
        try {

          if (result instanceof Object) {

            await this.supplierConnectionService.createActivityItem(result);

            await this.loadActivitiesData();

            this.alertService.alert(AlertType.Success, {
              ClientMessage: DialogMessage.SuccessSave,
            });
          }
        } catch (error) {
          this.alertService.error(error);
        }

      });
    } catch (e) {
      this.alertService.error(e);
    }

  }

  async onUpdateActivity(dataRow:IConnectionActivity,viewState:boolean) {

    try {

      dataRow.Readonly = !Boolean(this.formMode);
      
      const dialogRef = this.dialog.open(DialogConnectionActivityComponent, {
        disableClose: true,
        width: this.layoutService.IsXLarge ? '50%' : '70%',
        height: this.layoutService.IsXLarge ? '40%' : '70%',
        data: {
          object: Object.assign({}, dataRow)
        }
      });

      dialogRef.afterClosed().subscribe(async (result: IConnectionActivity) => {
        try {

          if (result instanceof Object) {

            await this.supplierConnectionService.updateActivityItem(result);
            
             await this.loadActivitiesData();

            this.alertService.alert(AlertType.Success, {
              ClientMessage: DialogMessage.SuccessSave,
            });
            
          }

        } catch (error) {
          this.alertService.error(error);
        }

      });
    } catch (e) {
      this.alertService.error(e);
    }

  }

  async onDeleteActivity(dataRow:IConnectionActivity) {

    try {

      if (confirm(DialogMessage.ConfirmQuestion)) {

        await this.supplierConnectionService.deleteActivityItem(dataRow.Id);

        await this.loadActivitiesData();
      }

    } catch (e) {

      this.alertService.error(e);

    }

  }

   async onAddEvent() {

    try {

      if(!this.connectionDetails.Id)
      {
        this.connectionDetails = await this.supplierConnectionService.createSupplierConnection(this.connectionDetails);
      }

      const connectionPeakEvent:IConnectionPeakEvent = {
        SupplierConnectionId : this.connectionDetails.Id
      }

      const dialogRef = this.dialog.open(DialogConnectionEventComponent, {
        disableClose: true,
       width: this.layoutService.IsXLarge ? '50%' : '70%',
        height: this.layoutService.IsXLarge ? '40%' : '70%',
        data: {
          object: connectionPeakEvent
        }
      });

      dialogRef.afterClosed().subscribe(async (result: IConnectionPeakEvent) => {
        try {

          if (result instanceof Object) {

            await this.supplierConnectionService.createEventItem(result);

            await this.loadEventData();

            this.alertService.alert(AlertType.Success, {
              ClientMessage: DialogMessage.SuccessSave,
            });
          }
        } catch (error) {
          this.alertService.error(error);
        }

      });
    } catch (e) {
      this.alertService.error(e);
    }

  }

  async onUpdateEvent(dataRow:IConnectionPeakEvent,viewState:boolean) {

    try {

      dataRow.Readonly = !Boolean(this.formMode);

      const dialogRef = this.dialog.open(DialogConnectionEventComponent, {
        disableClose: true,
        width: this.layoutService.IsXLarge ? '50%' : '70%',
        height: this.layoutService.IsXLarge ? '40%' : '70%',
        data: {
          object: Object.assign({},dataRow)
        }
      });

      dialogRef.afterClosed().subscribe(async (result: IConnectionPeakEvent) => {
        try {

          if (result instanceof Object) {

            await this.supplierConnectionService.updateEventItem(result);

            await this.loadEventData();

            this.alertService.alert(AlertType.Success, {
              ClientMessage: DialogMessage.SuccessSave,
            });

          }

        } catch (error) {
          this.alertService.error(error);
        }

      });
    } catch (e) {
      this.alertService.error(e);
    }

  }

  async onDeletePeakEvent(dataRow:IConnectionPeakEvent) {

    try {

      if (confirm(DialogMessage.ConfirmQuestion)) {

        await this.supplierConnectionService.deleteEventItem(dataRow.Id);

        await this.loadEventData();
      }

    } catch (e) {

      this.alertService.error(e);

    }

  }

  async onUpdateActivityConditions(dataRow:IConnectionActivity) {

    try {

      dataRow.Readonly = !Boolean(this.formMode);

      const dialogRef = this.dialog.open(DialogActivityConditionsComponent, {
        disableClose: true,
        width: this.layoutService.IsXLarge ? '60%' : '80%',
        height: this.layoutService.IsXLarge ? '40%' : '70%',
        data: {
          object: <IConnectionActivity> dataRow
        }
      });
      
    } catch (e) {
      this.alertService.error(e);
    }

  }

  

 
  //#endregion

  //#region [private methods]  
  
  private setActivitiesTotalRecords(){
      this.ActivitiesTotal = this.activitiesList.map(x=>x.TotalBudget).reduce((x,y)=>x+y,0);
  }

  private setEventsTotalRecords(){
    this.EventsTotal = this.eventsList.map(x=>x.Budget).reduce((x,y)=>x+y,0);
  }

  private async initLists() {

    this.projectList = await this.listService.getProjectsList();

    this.supplierList = await this.listService.getSuppliersList();

    this.managerList = await this.listService.getManagersList();

  }

  //#endregion
 

  


}
