import { SupplierService } from './../../../admin/services/supplier.service';
import { SelectionModel } from '@angular/cdk/collections';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { enmStockStatus } from 'app/core/enums/list-type.enum';
import { AlertService } from 'app/core/services/alert.service';
import { DialogMessage } from 'app/core/static/messages';
import { AppContextService } from 'app/shared/services/app-context.service';
import { LayoutService } from 'app/shared/services/layout.service';
import { DialogStockDetailsComponent } from 'app/views/suppliers/components/dialog-stock-details/dialog-stock-details.component';
import { IActivityStock } from 'app/views/suppliers/model/ActivityStock';
import { ProjectManagerService } from 'app/views/suppliers/services/project-manager.service';
import { SupplierConnectionService } from '../../services/supplier-connection.service';
import { AlertType } from 'app/core/enums/alert.enum';

@Component({
  templateUrl: './connection-stocks.component.html',
  styleUrls: ['./connection-stocks.component.scss']
})
export class ConnectionStocksComponent implements OnInit {

  @ViewChild(MatSort) matSort: MatSort
  @ViewChild(MatPaginator) paginator: MatPaginator;
  public displayColumns = ['Name','Status','SendDate','TotalActivities','TotalBudget','TotalBudgetConfirmed','actions'];
  public supplierStockDS: MatTableDataSource<IActivityStock>;
  public supplierStockList: Array<IActivityStock>;
  public selectionRows = new SelectionModel<IActivityStock>(false, []);
  public enableStatus: enmStockStatus.Ready;
  public filterText:string = "";
  constructor(private supplierConnectionService: SupplierConnectionService,
    private appCtx:AppContextService,
    private alertService: AlertService,
    public layoutService: LayoutService,
    public route:ActivatedRoute,
    public router: Router,
    public dialog: MatDialog) { }
    //#region [life cycle hooks]
    async ngOnInit() {

      try {
  
        this.appCtx.SupplierConnectionId = this.route.snapshot.queryParamMap.get("id");

        this.supplierStockList = await this.supplierConnectionService.getSupplierStocks(this.appCtx.SupplierConnectionId);
  
        this.supplierStockDS = new MatTableDataSource(this.supplierStockList);
  
        this.supplierStockDS.sort = this.matSort;
  
        this.supplierStockDS.paginator = this.paginator;
  
      } catch (e) {
        this.alertService.error(e);
      }
    }
    //#endregion

     //#region [events]
  
  onUpdateActivityStock(dataRow: IActivityStock) {
    
    const dialogRef = this.dialog.open(DialogStockDetailsComponent, {
        disableClose: true,
        width: this.layoutService.IsXLarge ? '30%' : '50%',
        height: this.layoutService.IsXLarge ? '50%' : '50%',
        data: {
           object: Object.assign({}, dataRow)
        }
      }).afterClosed().subscribe(async (result: IActivityStock) => {
        if (result instanceof Object) {
          this.updateItemDataRow(dataRow, result)
        }
      });
    
  }

  async onCancelActivityStock(dataRow: IActivityStock) {
    
       
  }

  async onSendActivityStock(dataRow: IActivityStock) {
    
    try {

      if(!dataRow.IsAllAdministrationConfirmed){
        this.alertService.alert(AlertType.Warning, { ClientMessage: DialogMessage.NotAllActivitiesConfirmed });
        return false;
      }

      if (confirm(DialogMessage.ConfirmQuestion)) {
        dataRow.StatusId = enmStockStatus.AccountantReview;

        const result = await this.supplierConnectionService.updateStatusStock(dataRow);

        this.updateItemDataRow(dataRow, result)
      }
      
    } catch (error) {
      this.alertService.error(error);
    }
    
    
  }

  async onCompletedStock(dataRow: IActivityStock) {
    
    try {

      if (confirm(DialogMessage.ConfirmQuestion)) {
        dataRow.StatusId = enmStockStatus.Completed;

        const result = await this.supplierConnectionService.updateStatusStock(dataRow);

        this.updateItemDataRow(dataRow, result)
      }
      
    } catch (error) {
      this.alertService.error(error);
    }
    
    
  }

  updateItemDataRow(dataRow:IActivityStock,result:IActivityStock){

    let index = this.supplierStockDS.filteredData.findIndex(x=>x.Id == dataRow.Id);

    this.supplierStockDS.data[index] = result;

    this.applyFilter(this.filterText);

  }

  applyFilter(filterValue: string) {

    filterValue = filterValue.trim(); // Remove whitespace

    filterValue = filterValue.toLowerCase(); // MatTableDataSource defaults to lowercase matches

    this.supplierStockDS.filter = filterValue;

    this.supplierStockDS.paginator = this.paginator;

    this.supplierStockDS.sort = this.matSort;

    this.filterText = filterValue;
  }

  //#endregion

   //#region [methods]

  //#endregion

}
