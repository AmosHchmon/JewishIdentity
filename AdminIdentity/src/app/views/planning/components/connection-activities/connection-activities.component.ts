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
import { enmActivitiesView } from 'app/views/suppliers/enum/activities-view.enum';
import { ISupplierActivitiesAggregate } from '../../model/supplier-activities-aggregate';
import { ISupplierConnection } from '../../model/supplier-conection';
import { SupplierConnectionService } from '../../services/supplier-connection.service';

@Component({
  selector: 'app-connection-activities',
  templateUrl: './connection-activities.component.html',
  styleUrls: ['./connection-activities.component.scss']
})
export class ConnectionActivitiesComponent implements OnInit {

  @ViewChild(MatSort) matSort: MatSort
  @ViewChild(MatPaginator) paginator: MatPaginator;
  public displayColumns = ['ActivityTypeName','Total','AdministrationConfirm','WorkPlansConfirmed', 'Assigned','Done','actions'];
  public SupplierActivitiesActivityDS: MatTableDataSource<ISupplierActivitiesAggregate>;
  public SupplierActivitiesActivityList: Array<ISupplierActivitiesAggregate>;
  public selectionRows = new SelectionModel<ISupplierActivitiesAggregate>(false, []);
  public connectionId: string;
  public selectedView = enmActivitiesView.list;
  public connectionDetails:ISupplierConnection = {};
  public startDate: Date = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  public endDate: Date = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0);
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

        this.appCtx.FilterStartDate ??= this.startDate;

        this.appCtx.FilterEndDate ??= this.endDate;

        this.appCtx.SupplierConnectionId = this.route.snapshot.queryParamMap.get("id");

         await this.onLoadData();
  
      } catch (e) {
        this.alertService.error(e);
      }
    }

    async onLoadData(){

      try {
        
      this.SupplierActivitiesActivityList = await this.supplierConnectionService.GetTotalReportedActvities(this.appCtx.SupplierConnectionId,this.appCtx.FilterStartDate,this.appCtx.FilterEndDate);
  
      this.SupplierActivitiesActivityDS = new MatTableDataSource(this.SupplierActivitiesActivityList);

      this.SupplierActivitiesActivityDS.sort = this.matSort;

      this.SupplierActivitiesActivityDS.paginator = this.paginator;

      }catch (e) {
        this.alertService.error(e);
      }

    }
    //#endregion

     //#region [events]
  
   applyFilter(filterValue: string) {

    filterValue = filterValue.trim(); // Remove whitespace

    filterValue = filterValue.toLowerCase(); // MatTableDataSource defaults to lowercase matches

    this.SupplierActivitiesActivityDS.filter = filterValue;

    this.SupplierActivitiesActivityDS.paginator = this.paginator;

    this.SupplierActivitiesActivityDS.sort = this.matSort;
  }

  //#endregion

   //#region [methods]

  //#endregion
 

}
