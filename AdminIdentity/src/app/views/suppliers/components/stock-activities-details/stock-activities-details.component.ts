import { SelectionModel } from '@angular/cdk/collections';
import { Component, NgZone, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { AlertType } from 'app/core/enums/alert.enum';
import { enmActivityStatus, ActivityConditionType } from 'app/core/enums/list-type.enum';
import { AlertService } from 'app/core/services/alert.service';
import { DialogMessage } from 'app/core/static/messages';
import { AppContextService } from 'app/shared/services/app-context.service';
import { LayoutService } from 'app/shared/services/layout.service';
import { IConnectionActivityCondition } from 'app/views/planning/model/connection-activity-condition';
import { SupplierConnectionService } from 'app/views/planning/services/supplier-connection.service';
import { IReportedActivity } from '../../model/IReportedActivity';
import { DialogCoordinatorActivitiesComponent } from '../coordinator-activities/dialog-coordinator-activities/dialog-coordinator-activities.component';

@Component({
  templateUrl: './stock-activities-details.component.html',
  styleUrls: ['./stock-activities-details.component.scss'],
})
export class StockActivitiesDetailsComponent implements OnInit {
  @ViewChild(MatSort) matSort: MatSort
  @ViewChild(MatPaginator) paginator: MatPaginator;
  public displayColumns = ['Id','ActivityName','Date','Status','StartTime','Duration','ActualParticipants','UnitCost','IsPaymentConfirm','actions'];
  public ReportedActivityDS: MatTableDataSource<IReportedActivity>;
  public ReportedActivityList: Array<IReportedActivity>;
  public activityConditions :Array<IConnectionActivityCondition> = []
  public selectionRows = new SelectionModel<IReportedActivity>(true, []);
  public connectionActivityId:number;
  public filterText: string = "";
  public viewMode: boolean;
  

  constructor(private supplierConnectionService: SupplierConnectionService,
    public appCtx:AppContextService,
    private alertService: AlertService,
     public layoutService :LayoutService ,
    public route: ActivatedRoute,
     public router: Router,
     private zone:NgZone,
    public dialog: MatDialog) { }
    //#region [life cycle hooks]
    async ngOnInit() {

      try {

        this.connectionActivityId = parseInt(this.route.snapshot.queryParamMap.get("id"));

        this.viewMode = JSON.parse(this.route.snapshot.queryParamMap.get("state"));

         await this.onLoadData();

      } catch (e) {
        this.alertService.error(e);
      }
    }

    async onLoadData(){

      try {
        
      this.ReportedActivityList = await this.supplierConnectionService.getStockPaymentActivities(this.appCtx.StockId,this.connectionActivityId);
  
      this.ReportedActivityDS = new MatTableDataSource(this.ReportedActivityList);

      this.ReportedActivityDS.sort = this.matSort;

      this.ReportedActivityDS.paginator = this.paginator;

      }catch (e) {
        this.alertService.error(e);
      }

    }
    //#endregion

     //#region [events]

  async onDetachedFromStock(dataRow:IReportedActivity,){

    try {
      
      if (confirm(DialogMessage.ConfirmQuestion)) {

      dataRow.StatusId =  enmActivityStatus.WorkPlansConfirmed;

      await this.supplierConnectionService.toggleActivityStock(dataRow);

      await this.onLoadData();
      
     }
      
    } catch (error) {
      this.alertService.error(error);
    }
   

  }

   async onUpdateList(activityStatus:enmActivityStatus){

    try {
      
      if (this.selectionRows.selected.length === 0) {
        this.alertService.alert(AlertType.Warning, {
          ClientMessage: DialogMessage.RowMustSelected
        });
        return false;
      }
      
      if (confirm(DialogMessage.ConfirmQuestion)) {

        let list = this.selectionRows.selected;

        list.forEach(x=>x.StatusId = activityStatus);

        await this.supplierConnectionService.UpdateReportedActivityList(list);

        this.onLoadData();
     }
      
    } catch (error) {
      this.alertService.error(error);
    }
   

  }

  async onUpdateActivity(dataRow:IReportedActivity) {

    try {

      const dialogRef = this.dialog.open(DialogCoordinatorActivitiesComponent, {
        disableClose: true,
        width: this.layoutService.IsXLarge ? '50%' : '70%',
        height: this.layoutService.IsXLarge ? '70%' : '70%',
        data: {
          object: Object.assign({}, dataRow)
        }
      });

      dialogRef.afterClosed().subscribe(async (result: IReportedActivity) => {
        try {

          if (result instanceof Object) {

            this.updateItemDataRow(dataRow,result);

          }

        } catch (error) {
          this.alertService.error(error);
        }

      });
    } catch (e) {
      this.alertService.error(e);
    }

  }


   async onViewActivity(dataRow:IReportedActivity) {

    try {
      
      const dialogRef = this.dialog.open(DialogCoordinatorActivitiesComponent, {
        disableClose: true,
        width: this.layoutService.IsXLarge ? '50%' : '70%',
        height: this.layoutService.IsXLarge ? '70%' : '70%',
        data: {
          object: Object.assign({Readonly:true}, dataRow)
        }
      });

      dialogRef.afterClosed().subscribe(async (result: IReportedActivity) => {
        try {

          if (result instanceof Object) {

            this.updateItemDataRow(dataRow,result);

          }

        } catch (error) {
          this.alertService.error(error);
        }

      });
    } catch (e) {
      this.alertService.error(e);
    }

  }

  updateItemDataRow(dataRow:IReportedActivity,result:IReportedActivity){

    let index = this.ReportedActivityDS.data.findIndex(x=>x.Id == dataRow.Id);

    this.ReportedActivityDS.data[index] = result;

    this.applyFilter(this.filterText);

  }

  getTotalCost() {
    if(this.ReportedActivityDS?.filteredData){
      return this.ReportedActivityDS.filteredData.map(t => t.UnitCost).reduce((acc, value) => acc + value, 0);
    }
  }
  
  applyFilter(filterValue: string) {

    filterValue = filterValue.trim(); // Remove whitespace

    filterValue = filterValue.toLowerCase(); // MatTableDataSource defaults to lowercase matches

    this.ReportedActivityDS.filter = filterValue;

    this.ReportedActivityDS.paginator = this.paginator;

    this.ReportedActivityDS.sort = this.matSort;

    this.filterText = filterValue;
  }

  //#endregion

   //#region [methods]

   isConditionValid(conditionType:ActivityConditionType,value:number) : boolean {
      return this.activityConditions.find(x=>x.ActivityConditionTypeId == conditionType)?.Quentity <= value;
   }
  
  //#endregion

}

