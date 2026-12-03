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
import { DialogCoordinatorActivitiesComponent } from 'app/views/suppliers/components/coordinator-activities/dialog-coordinator-activities/dialog-coordinator-activities.component';
import { IReportedActivity } from 'app/views/suppliers/model/IReportedActivity';
import { SupplierConnectionService } from '../../services/supplier-connection.service';

@Component({
  selector: 'app-payment-confirm-activities',
  templateUrl: './payment-confirm-activities.component.html',
  styleUrls: ['./payment-confirm-activities.component.scss']
})
export class PaymentConfirmActivitiesComponent implements OnInit {
  @ViewChild(MatSort) matSort: MatSort
  @ViewChild(MatPaginator) paginator: MatPaginator;
  public displayColumns = ['select','ActivityName','Date','StartTime', 'Status','IsConditionValid','ActualParticipants','IsPaymentConfirm','actions'];
  public ReportedActivityDS: MatTableDataSource<IReportedActivity>;
  public ReportedActivityList: Array<IReportedActivity>;
  public selectionRows = new SelectionModel<IReportedActivity>(false, []);
  public connectionActivityId:string;
  public filterText:string = "";
  constructor(private supplierConnectionService: SupplierConnectionService,
    public appCtx:AppContextService,
    private alertService: AlertService,
     public layoutService :LayoutService ,
    public route: ActivatedRoute,
     public router: Router,
    public dialog: MatDialog) { }
    //#region [life cycle hooks]
    async ngOnInit() {

      try {

        this.connectionActivityId = this.route.snapshot.queryParamMap.get("id");

         await this.onLoadData();

      } catch (e) {
        this.alertService.error(e);
      }
    }

    async onLoadData(){

      try {
        
      this.ReportedActivityList = await this.supplierConnectionService.GetPaymentConfirmActvities(this.appCtx.SupplierConnectionId,this.connectionActivityId,this.appCtx.FilterStartDate,this.appCtx.FilterEndDate);
  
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

  async onPaymentTranfer(dataRow:IReportedActivity,activityStatus:boolean){

    try {
      
      if (confirm(DialogMessage.ConfirmQuestion)) {

      dataRow.StatusId =  activityStatus ? enmActivityStatus.AdminintrationConfirmed : enmActivityStatus.AdminintrationRejected;

      let result = await this.supplierConnectionService.UpdateReportedActivity(dataRow);

      this.updateItemDataRow(dataRow,result);

     }
      
    } catch (error) {
      this.alertService.error(error);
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

