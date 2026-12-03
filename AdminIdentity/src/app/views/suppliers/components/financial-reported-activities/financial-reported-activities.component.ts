import { trigger, state, style, transition, animate } from '@angular/animations';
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
import { IDoneActivityAggregate } from '../../model/IDoneActivityAggregate';
import { ProjectManagerService } from '../../services/project-manager.service';

@Component({
  selector: 'app-financial-reported-activities',
  templateUrl: './financial-reported-activities.component.html',
  styleUrls: ['./financial-reported-activities.component.scss'],
  animations: [
    trigger('detailExpand', [
      state('collapsed', style({ height: '0px', minHeight: '0' })),
      state('expanded', style({ height: '*' })),
      transition('expanded <=> collapsed', animate('225ms cubic-bezier(0.4, 0.0, 0.2, 1)')),
    ]),
  ],
})
export class FinancialReportedActivitiesComponent implements OnInit {

  @ViewChild(MatSort) matSort: MatSort
  @ViewChild(MatPaginator) paginator: MatPaginator;
  public displayColumns = ['AssignerName','TotalDone','ReadyToSend','ManagerPending','actions'];
  public ReportedActivityDS: MatTableDataSource<IDoneActivityAggregate>;
  public ReportedActivityList: Array<IDoneActivityAggregate>;
  public selectionRows = new SelectionModel<IDoneActivityAggregate>(false, []);
  public connectionId: string;
  public startDate: Date = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  public endDate: Date = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0);;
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

        this.appCtx.FilterStartDate ??= this.startDate;

        this.appCtx.FilterEndDate ??= this.endDate;

         await this.onLoadData();
  
      } catch (e) {
        this.alertService.error(e);
      }
    }

    async onLoadData(){

      try {
        
      this.ReportedActivityList = await this.projectManagerService.GetTotalDoneActivities(this.appCtx.SupplierConnectionId,this.appCtx.FilterStartDate,this.appCtx.FilterEndDate);
  
      this.ReportedActivityDS = new MatTableDataSource(this.ReportedActivityList);

      this.ReportedActivityDS.sort = this.matSort;

      this.ReportedActivityDS.paginator = this.paginator;

      }catch (e) {
        this.alertService.error(e);
      }

    }
    //#endregion

     //#region [events]
  
  onRouteCoordinatorReported(coordinatorId: string) {

    this.appCtx.CoordinatorId = coordinatorId;

    this.router.navigate(["supplier/coordinator-reported-activities"])

  }

   applyFilter(filterValue: string) {

    filterValue = filterValue.trim(); // Remove whitespace

    filterValue = filterValue.toLowerCase(); // MatTableDataSource defaults to lowercase matches

    this.ReportedActivityDS.filter = filterValue;

    this.ReportedActivityDS.paginator = this.paginator;

    this.ReportedActivityDS.sort = this.matSort;
  }

  //#endregion

   //#region [methods]

  //#endregion
 

}
