import { AppContextService } from './../../../../shared/services/app-context.service';
import { SelectionModel } from '@angular/cdk/collections';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { AlertService } from 'app/core/services/alert.service';
import { LayoutService } from 'app/shared/services/layout.service';
import { ISupplierConnection } from 'app/views/planning/model/supplier-conection';
import { SupplierConnectionService } from 'app/views/planning/services/supplier-connection.service';
import { ProjectManagerService } from '../../services/project-manager.service';
import { MatRadioChange } from '@angular/material/radio';
import { enmConnectionStatus } from 'app/core/enums/list-type.enum';

@Component({
  selector: 'app-supplier-projects',
  templateUrl: './supplier-projects.component.html',
  styleUrls: ['./supplier-projects.component.scss']
})
export class SupplierProjectsComponent implements OnInit {
  @ViewChild(MatSort) matSort: MatSort
  @ViewChild(MatPaginator) paginator: MatPaginator;
  public displayColumns = ['ProjectName','StartDate','EndDate', 'TotalActivities','Status','actions'];
  public supplierConnectionDS: MatTableDataSource<ISupplierConnection>;
  public supplierConnectionList: Array<ISupplierConnection>;
  public selectionRows = new SelectionModel<ISupplierConnection>(false, []);
  public filterText: string = "";
  public selectedStatus: string = enmConnectionStatus.Opened.toString(); 
  constructor(private projectManagerService: ProjectManagerService,
    private appCtx:AppContextService,
    private alertService: AlertService,
     public layoutService :LayoutService ,
     public router: Router,
    public dialog: MatDialog) { }
    //#region [life cycle hooks]
    async ngOnInit() {

      try {
  
        this.supplierConnectionList = await this.projectManagerService.getProjects();
  
        this.supplierConnectionDS = new MatTableDataSource(this.supplierConnectionList);
  
        this.supplierConnectionDS.sort = this.matSort;
  
        this.supplierConnectionDS.paginator = this.paginator;
  
      } catch (e) {
        this.alertService.error(e);
      }
    }
    //#endregion

     //#region [events]
  
  onRouteConfirm(connectionId: string) {
    
    this.appCtx.SupplierConnectionId = connectionId;

    this.router.navigate(["supplier/approved-activities"])
    
  }

  onFilterByStatus(event: MatRadioChange) {
    
    const value = parseInt(event.value);

    switch (value) {
      case enmConnectionStatus.Opened:
        this.supplierConnectionDS = new MatTableDataSource(this.supplierConnectionList.filter(x=>x.StatusId === value));
        break;
      case enmConnectionStatus.Complete:
        this.supplierConnectionDS = new MatTableDataSource(this.supplierConnectionList.filter(x=>x.StatusId > value));
        break;
      default:
        this.supplierConnectionDS = new MatTableDataSource(this.supplierConnectionList);
    }
    
    this.supplierConnectionDS.sort = this.matSort;

    this.supplierConnectionDS.paginator = this.paginator;

    this.applyFilter(this.filterText);
  }

  onRouteStock(connectionId: string) {

    this.appCtx.SupplierConnectionId = connectionId;

    this.router.navigate(["supplier/stocks"])
    
  }

  onRouteReported(connectionId: string) {
    
    this.appCtx.SupplierConnectionId = connectionId;

    this.router.navigate(["supplier/reported-activities"])
    
  }

   applyFilter(filterValue: string) {

    filterValue = filterValue.trim(); // Remove whitespace

    filterValue = filterValue.toLowerCase(); // MatTableDataSource defaults to lowercase matches

    this.supplierConnectionDS.filter = filterValue;

    this.supplierConnectionDS.paginator = this.paginator;

    this.supplierConnectionDS.sort = this.matSort;
  }

  //#endregion

   //#region [methods]

  //#endregion
 



}
