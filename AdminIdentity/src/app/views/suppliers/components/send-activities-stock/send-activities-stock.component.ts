import { IActivityStock } from './../../model/ActivityStock';
import { SelectionModel } from '@angular/cdk/collections';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { AlertService } from 'app/core/services/alert.service';
import { AppContextService } from 'app/shared/services/app-context.service';
import { LayoutService } from 'app/shared/services/layout.service';
import { ProjectManagerService } from '../../services/project-manager.service';
import { DialogStockDetailsComponent } from '../dialog-stock-details/dialog-stock-details.component';
import { enmStockStatus } from 'app/core/enums/list-type.enum';
import { DialogMessage } from 'app/core/static/messages';
import { AlertType } from 'app/core/enums/alert.enum';

@Component({
  selector: 'app-send-activities-stock',
  templateUrl: './send-activities-stock.component.html',
  styleUrls: ['./send-activities-stock.component.scss']
})
export class SendActivitiesStockComponent implements OnInit {
@ViewChild(MatSort) matSort: MatSort
  @ViewChild(MatPaginator) paginator: MatPaginator;
  public displayColumns = ['Name','Status','SendDate','TotalActivities','TotalBudget','TotalBudgetConfirmed','actions'];
  public supplierStockDS: MatTableDataSource<IActivityStock>;
  public supplierStockList: Array<IActivityStock>;
  public selectionRows = new SelectionModel<IActivityStock>(false, []);
  public enableStatus: enmStockStatus.Ready;
  public filterText:string = "";
  public currentStock:IActivityStock;
  constructor(private projectManagerService: ProjectManagerService,
    private appCtx:AppContextService,
    private alertService: AlertService,
     public layoutService :LayoutService ,
     public router: Router,
    public dialog: MatDialog) { }
    //#region [life cycle hooks]
    async ngOnInit() {

      try {
  
        await this.loadData();

        this.currentStock = this.supplierStockDS.data.find(x=>x.StatusId == enmStockStatus.Ready);
  
      } catch (e) {
        this.alertService.error(e);
      }

     
    }
    //#endregion

     //#region [events]

     onRouteActivitiesList(row: IActivityStock) {
    
      this.router.navigate(["supplier/stock-activities"], { queryParams: { id: row.Id,state:row.StatusId >= 6005 } })
      
    }
  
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
    
    try {
      
      if (confirm(DialogMessage.ConfirmQuestion)) {
        dataRow.StatusId = enmStockStatus.Canceled;

        const result = await this.projectManagerService.updateStatusStock(dataRow);

        this.updateItemDataRow(dataRow, result)
      }

    } catch (error) {
      this.alertService.error(error);
    }
    
  }

  async onSendActivityStock(dataRow: IActivityStock) {
    
    try {

      if(dataRow.Files.length > 0){

        if (confirm(DialogMessage.ConfirmQuestion)) {

            dataRow.StatusId = enmStockStatus.Sended;
  
            const result = await this.projectManagerService.updateStatusStock(dataRow);
  
            this.updateItemDataRow(dataRow, result);
  
        }

      }else{

        this.alertService.alert(AlertType.Warning, {
          ClientMessage: DialogMessage.StockFileMissed,
        });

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
          await this.loadData();
        }
        
      });

    } catch (e) {
      this.alertService.error(e);
    }

  }

  updateItemDataRow(dataRow:IActivityStock,result:IActivityStock){

    let index = this.supplierStockDS.filteredData.findIndex(x=>x.Id == dataRow.Id);

    this.supplierStockDS.data[index] = result;

    this.currentStock = this.supplierStockDS.data.find(x=>x.StatusId == enmStockStatus.Ready);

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

   async  loadData() {
   
    this.supplierStockList = await this.projectManagerService.getActivitiesStock(this.appCtx.SupplierConnectionId);

    this.supplierStockDS = new MatTableDataSource(this.supplierStockList);

    this.supplierStockDS.sort = this.matSort;

    this.supplierStockDS.paginator = this.paginator;
  }

  //#endregion
 



}