import { SelectionModel } from '@angular/cdk/collections';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { AlertService } from 'app/core/services/alert.service';
import { AppContextService } from 'app/shared/services/app-context.service';
import { LayoutService } from 'app/shared/services/layout.service';
import { ISupplierActivitiesAggregate } from 'app/views/planning/model/supplier-activities-aggregate';
import { SupplierConnectionService } from 'app/views/planning/services/supplier-connection.service';
import { IActivityStock } from '../../model/ActivityStock';
import { ProjectManagerService } from '../../services/project-manager.service';

@Component({
  templateUrl: './stock-activities.component.html',
  styleUrls: ['./stock-activities.component.scss']
})
export class StockActivitiesComponent implements OnInit {

  @ViewChild(MatSort) matSort: MatSort
  @ViewChild(MatPaginator) paginator: MatPaginator;
  public displayColumns = ['ActivityTypeName','Total','PendingFinancialConfirm','FinancialConfirmed', 'FinancialRejected','TotalBudget','TotalBudgetConfirmed','actions'];
  public SupplierActivitiesActivityDS: MatTableDataSource<ISupplierActivitiesAggregate>;
  public SupplierActivitiesActivityList: Array<ISupplierActivitiesAggregate>;
  public selectionRows = new SelectionModel<ISupplierActivitiesAggregate>(false, []);
  public connectionId: string;
  public stock: IActivityStock;
  public viewMode: boolean | string;
  constructor(private supplierConnectionService: SupplierConnectionService,
    private projectManagerService: ProjectManagerService,
    public appCtx:AppContextService,
    private alertService: AlertService,
     public layoutService :LayoutService ,
    public route: ActivatedRoute,
     public router: Router,
    public dialog: MatDialog) { }
    //#region [life cycle hooks]
    async ngOnInit() {

      try {

        this.appCtx.StockId = this.route.snapshot.queryParamMap.get("id");

        this.viewMode = JSON.parse(this.route.snapshot.queryParamMap.get("state"));

        this.stock = await this.supplierConnectionService.getStockDetails(this.appCtx.StockId);

         await this.onLoadData();
  
      } catch (e) {
        this.alertService.error(e);
      }
    }

    async onLoadData(){

      try {
        
      this.SupplierActivitiesActivityList = await this.projectManagerService.getStockPendingActivities(this.appCtx.StockId);
  
      this.SupplierActivitiesActivityDS = new MatTableDataSource(this.SupplierActivitiesActivityList);

      this.SupplierActivitiesActivityDS.sort = this.matSort;

      this.SupplierActivitiesActivityDS.paginator = this.paginator;

      }catch (e) {
        this.alertService.error(e);
      }

    }
    //#endregion

     //#region [events]
  
 

  //#endregion

   //#region [methods]
 applyFilter(filterValue: string) {

    filterValue = filterValue.trim(); // Remove whitespace

    filterValue = filterValue.toLowerCase(); // MatTableDataSource defaults to lowercase matches

    this.SupplierActivitiesActivityDS.filter = filterValue;

    this.SupplierActivitiesActivityDS.paginator = this.paginator;

    this.SupplierActivitiesActivityDS.sort = this.matSort;
  }
  //#endregion
 

}

