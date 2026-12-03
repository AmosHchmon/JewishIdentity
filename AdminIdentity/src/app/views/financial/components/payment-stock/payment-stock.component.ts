import { trigger, state, style, transition, animate } from '@angular/animations';
import { SelectionModel } from '@angular/cdk/collections';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatCheckboxChange } from '@angular/material/checkbox';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { AlertType } from 'app/core/enums/alert.enum';
import { ActivityConditionType, enmActivityStatus, enmStockStatus } from 'app/core/enums/list-type.enum';
import { AlertService } from 'app/core/services/alert.service';
import { DialogMessage } from 'app/core/static/messages';
import { AppContextService } from 'app/shared/services/app-context.service';
import { LayoutService } from 'app/shared/services/layout.service';
import { IConnectionActivityCondition } from 'app/views/planning/model/connection-activity-condition';
import { SupplierConnectionService } from 'app/views/planning/services/supplier-connection.service';
import { DialogCoordinatorActivitiesComponent } from 'app/views/suppliers/components/coordinator-activities/dialog-coordinator-activities/dialog-coordinator-activities.component';
import { IActivityStock } from 'app/views/suppliers/model/ActivityStock';
import { IReportedActivity } from 'app/views/suppliers/model/IReportedActivity';
import { FinancialService } from '../../services/financial.service';

@Component({
  selector: 'app-payment-stock',
  templateUrl: './payment-stock.component.html',
  styleUrls: ['./payment-stock.component.scss'],
  animations: [
    trigger('detailExpand', [
      state('collapsed', style({height: '0px', minHeight: '0'})),
      state('expanded', style({height: '*'})),
      transition('expanded <=> collapsed', animate('225ms cubic-bezier(0.4, 0.0, 0.2, 1)')),
    ]),
  ],
})
export class PaymentStockComponent implements OnInit {

   @ViewChild(MatSort) matSort: MatSort
  @ViewChild(MatPaginator) paginator: MatPaginator;
  public displayColumns = ['expand','Id','ActivityName','Date', 'Status','StartTime','Duration','ActualParticipants','IsAccountantValidated','IsAccountantConfirmed','IsPaymentConfirm','actions'];
  public ReportedActivityDS: MatTableDataSource<IReportedActivity>;
  public ReportedActivityList: Array<IReportedActivity>;
  public activityConditions :Array<IConnectionActivityCondition> = []
  public selectionRows = new SelectionModel<IReportedActivity>(true, []);
  public connectionActivityId:string;
  public filterText: string = "";
  public viewMode: boolean | string;
  public stock: IActivityStock;
  public IsEnableUpdate: boolean;
  constructor(private supplierConnectionService: SupplierConnectionService,
    private financialService: FinancialService,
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

        this.viewMode = JSON.parse(this.route.snapshot.queryParamMap.get("state"));
        
        this.stock = await this.financialService.getStockDetails(this.appCtx.StockId);

        this.IsEnableUpdate = this.stock.StatusId == enmStockStatus.AccountantReview;

         await this.onLoadData();

      } catch (e) {
        this.alertService.error(e);
      }
    }

    async onLoadData(){

      try {
        
      this.ReportedActivityList = await this.financialService.getStockPaymentActivities(this.appCtx.StockId,this.connectionActivityId);
  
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

  async onPaymentTranfer(dataRow:IReportedActivity,activityStatus:enmActivityStatus){

    try {
      
      if (confirm(DialogMessage.ConfirmQuestion)) {

      if(activityStatus == enmActivityStatus.AccountantRejected){
          dataRow.AccountantRemarks = prompt("נא לציין סיבה לדחיה");
          if(!dataRow.AccountantRemarks)
            return true;
      }else if(activityStatus == enmActivityStatus.AdminintrationConfirmed && dataRow.StatusId == enmActivityStatus.AdminintrationExceptionalConfirmed){
          dataRow.AccountantRemarks = prompt("נא לציין סיבה לאישור");
          if(!dataRow.AccountantRemarks)
            return true;
      }

      dataRow.StatusId =  activityStatus;

      dataRow.IsAccountantValidated = true;

      let result = await this.supplierConnectionService.UpdateReportedActivity(dataRow);

      this.updateItemDataRow(dataRow,result);

     }
      
    } catch (error) {
      this.alertService.error(error);
    }
   

  }

   async onUpdateList(){

    try {
      
      if (confirm(DialogMessage.ConfirmQuestion)) {

        let list = [...this.ReportedActivityList];

        list.forEach(x=>x.IsAccountantConfirmed = true);

        await this.supplierConnectionService.UpdateReportedActivityList(list);

        this.onLoadData();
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

   isConditionValid(conditionType:ActivityConditionType,value:number) : boolean {
    return this.activityConditions.find(x=>x.ActivityConditionTypeId == conditionType)?.Quentity <= value;
 }
  
  isAllSelected() {
    const numSelected = this.selectionRows.selected.length;
    const numRows = this.ReportedActivityDS.data.length;
    return numSelected === numRows;
  }

  toggleAllRows($event:MatCheckboxChange) {
    if (!$event.checked) {
      this.selectionRows.clear();
      return;
    }

    this.selectionRows.select(...this.ReportedActivityDS.data.filter(r =>r.StatusId === enmActivityStatus.ApprovalPassed));
  }

  onConfirmAll() {
    this.onUpdateList()
  }


  //#endregion

}

