import { Router } from '@angular/router';
import { SelectionModel } from '@angular/cdk/collections';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { AlertService } from 'app/core/services/alert.service';
import { LayoutService } from 'app/shared/services/layout.service';
import { ISupplierConnection } from '../../model/supplier-conection';
import { SupplierConnectionService } from '../../services/supplier-connection.service';
import { enmConnectionStatus } from 'app/core/enums/list-type.enum';
import { MatRadioChange } from '@angular/material/radio';

@Component({
  selector: 'app-project-connection-list',
  templateUrl: './project-connection-list.component.html',
  styleUrls: ['./project-connection-list.component.scss']
})
export class ProjectConnectionListComponent implements OnInit {

  @ViewChild(MatSort) matSort: MatSort
  @ViewChild(MatPaginator) paginator: MatPaginator;
  public displayColumns = ['ProjectName','StartDate','EndDate','ProjectManagerName','SupplierName','BudgetFrame','Status','actions'];
  public supplierConnectionDS: MatTableDataSource<ISupplierConnection>;
  public supplierConnectionList: Array<ISupplierConnection>;
  public selectionRows = new SelectionModel<ISupplierConnection>(false, []);
  public selectedStatus: string = enmConnectionStatus.Opened.toString(); 

  public filterText:string = "";
  constructor(private supplierConnectionService: SupplierConnectionService,
    private alertService: AlertService,
     public layoutService :LayoutService ,
     public router: Router,
    public dialog: MatDialog) { }

    //#region [life cycle hooks]
    async ngOnInit() {

    try {

      this.supplierConnectionList = await this.supplierConnectionService.getSupplierConnections();

      this.supplierConnectionDS = new MatTableDataSource(this.supplierConnectionList.filter(x=>x.StatusId === parseInt(this.selectedStatus)));

      this.supplierConnectionDS.sort = this.matSort;

      this.supplierConnectionDS.paginator = this.paginator;

    } catch (e) {
      this.alertService.error(e);
    }
  }
    //#endregion
  

  //#region [events]

   applyFilter(filterValue: string) {

    filterValue = filterValue.trim(); // Remove whitespace

    filterValue = filterValue.toLowerCase(); // MatTableDataSource defaults to lowercase matches

    this.supplierConnectionDS.filter = filterValue;

    this.supplierConnectionDS.paginator = this.paginator;

    this.supplierConnectionDS.sort = this.matSort;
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

  //#endregion

  //#region [methods]

 

  //#endregion
 




}
