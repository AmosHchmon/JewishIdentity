import { AlertType } from './../../../../core/enums/alert.enum';
import { trigger, state, style, transition, animate } from '@angular/animations';
import { SelectionModel } from '@angular/cdk/collections';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { enmActivityStatus } from 'app/core/enums/list-type.enum';
import { AlertService } from 'app/core/services/alert.service';
import { DialogMessage } from 'app/core/static/messages';
import { AppContextService } from 'app/shared/services/app-context.service';
import { LayoutService } from 'app/shared/services/layout.service';
import { IActivityStock } from '../../model/ActivityStock';
import { IReportedActivity } from '../../model/IReportedActivity';
import { ProjectManagerService } from '../../services/project-manager.service';
import { DialogCoordinatorActivitiesComponent } from '../coordinator-activities/dialog-coordinator-activities/dialog-coordinator-activities.component';
import { DialogStockDetailsComponent } from '../dialog-stock-details/dialog-stock-details.component';
import { ICoordinator } from '../../model/ICoordinator';

@Component({
  selector: 'app-coordinator-reported-activities',
  templateUrl: './coordinator-reported-activities.component.html',
  styleUrls: ['./coordinator-reported-activities.component.scss'],
})
export class CoordinatorReportedActivitiesComponent implements OnInit {
  @ViewChild(MatSort) matSort: MatSort
  @ViewChild(MatPaginator) paginator: MatPaginator;
  public displayColumns = ['select','Id','ActivityName','Date', 'Status','Stock','ActualParticipants','IsPaymentConfirm','IsRepeat','actions'];
  public ReportedActivityDS: MatTableDataSource<IReportedActivity>;
  public ReportedActivityList: Array<IReportedActivity>;
  public selectionRows = new SelectionModel<IReportedActivity>(false, []);
  public filterText: string = "";
  public currentStock: IActivityStock;
  public coordintor: ICoordinator;
  constructor(private projectManagerService: ProjectManagerService,
    public appCtx:AppContextService,
    private alertService: AlertService,
     public layoutService :LayoutService ,
    public route: ActivatedRoute,
     public router: Router,
    public dialog: MatDialog) { }
    //#region [life cycle hooks]
    async ngOnInit() {

      try {

        await this.onLoadData();
        
        this.coordintor = await this.projectManagerService.getCoordinatorDetails(this.appCtx.CoordinatorId);

        this.currentStock = await this.projectManagerService.getCurrentStock(this.appCtx.SupplierConnectionId);
  
      } catch (e) {
        this.alertService.error(e);
      }
    }

    async onLoadData(){

      try {
        
      this.ReportedActivityList = await this.projectManagerService.getCoordinatorDoneActvities(this.appCtx.SupplierConnectionId,this.appCtx.CoordinatorId,this.appCtx.FilterStartDate,this.appCtx.FilterEndDate);
  
      this.ReportedActivityDS = new MatTableDataSource(this.ReportedActivityList);

      this.ReportedActivityDS.sort = this.matSort;

      this.ReportedActivityDS.paginator = this.paginator;

      }catch (e) {
        this.alertService.error(e);
      }

  }
  

    //#endregion

     //#region [events]

  toggleRow(element: IReportedActivity) {
    element.Expanded = !element.Expanded
  }

  onOpenMenu(){
    if(!this.currentStock){
      this.alertService.alert(AlertType.Info,{ClientMessage: DialogMessage.NotExistStock});
    }
  }

  async onPaymentTranfer(dataRow:IReportedActivity){

    try {
      
      if (confirm(DialogMessage.ConfirmQuestion)) {

      dataRow.StatusId = enmActivityStatus.ReadyToSend;

      let result = await this.projectManagerService.toggleActivityStock(dataRow);

      this.updateItemDataRow(dataRow,result);

     }
      
    } catch (error) {
      this.alertService.error(error);
    }
   

  }

   async onCreateStock() {

    try {
      
      const dialogRef = this.dialog.open(DialogStockDetailsComponent, {
        disableClose: true,
        width: this.layoutService.IsXLarge ? '30%' : '50%',
        height: this.layoutService.IsXLarge ? '50%' : '50%',
        data: {
          object: {}
        }
      }).afterClosed().subscribe(async (result: IActivityStock) => {
        if (result instanceof Object) {
          this.currentStock = result;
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

  //#endregion
 


}

