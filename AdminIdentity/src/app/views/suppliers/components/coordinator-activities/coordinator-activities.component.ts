import { ICoordinator } from './../../model/ICoordinator';
import { DialogCoordinatorActivitiesComponent } from './dialog-coordinator-activities/dialog-coordinator-activities.component';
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
import { IReportedActivity } from '../../model/IReportedActivity';
import { ProjectManagerService } from '../../services/project-manager.service';
import { enmActivityStatus } from 'app/core/enums/list-type.enum';
import { DialogMessage } from 'app/core/static/messages';
import { MatCheckboxChange } from '@angular/material/checkbox';
import { AlertType } from 'app/core/enums/alert.enum';
import { SupplierConnectionService } from 'app/views/planning/services/supplier-connection.service';

@Component({
  selector: 'app-coordinator-activities',
  templateUrl: './coordinator-activities.component.html',
  styleUrls: ['./coordinator-activities.component.scss'],
  animations: [
    trigger('detailExpand', [
      state('collapsed', style({ height: '0px', minHeight: '0' })),
      state('expanded', style({ height: '*' })),
      transition('expanded <=> collapsed', animate('225ms cubic-bezier(0.4, 0.0, 0.2, 1)')),
    ]),
  ],
})
export class CoordinatorActivitiesComponent implements OnInit {

 @ViewChild(MatSort) matSort: MatSort
  @ViewChild(MatPaginator) paginator: MatPaginator;
  public displayColumns = ['expand','select','Id','ActivityName','Date', 'Status','IsDone','IsRepeat','actions'];
  public ReportedActivityDS: MatTableDataSource<IReportedActivity>;
  public ReportedActivityList: Array<IReportedActivity>;
  public selectionRows = new SelectionModel<IReportedActivity>(true, []);
  // public startDate: Date = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  // public endDate: Date = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0);;
  public filterText: string = "";
  public coordintor: ICoordinator;

  constructor(private projectManagerService: ProjectManagerService,
    private supplierConnectionService: SupplierConnectionService,
    public appCtx:AppContextService,
    private alertService: AlertService,
     public layoutService :LayoutService ,
    public route: ActivatedRoute,
     public router: Router,
    public dialog: MatDialog) { }
    //#region [life cycle hooks]
    async ngOnInit() {

      try {

        this.coordintor = await this.projectManagerService.getCoordinatorDetails(this.appCtx.CoordinatorId);

         await this.onLoadData();
  
      } catch (e) {
        this.alertService.error(e);
      }
    }

    async onLoadData(){

      try {
        
      this.ReportedActivityList = await this.projectManagerService.getCoordinatorReportedActvities(this.appCtx.SupplierConnectionId,this.appCtx.CoordinatorId,this.appCtx.FilterStartDate,this.appCtx.FilterEndDate);
  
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

  isAllSelected() {
    const numSelected = this.selectionRows.selected.length;
    const numRows = this.ReportedActivityDS.filteredData.length;
    return numSelected === numRows;
  }

  toggleAllRows($event:MatCheckboxChange) {
    if (!$event.checked) {
      this.selectionRows.clear();
      return;
    }

    this.selectionRows.select(...this.ReportedActivityDS.filteredData.filter(r =>r.StatusId === enmActivityStatus.Created));
  }

  onConfirmAll() {
    this.onUpdateList(enmActivityStatus.WorkPlansConfirmed)
  }

 async onUpdateList(activityStatus:enmActivityStatus){

    try {
      
      if (this.selectionRows.selected.length === 0) {
        this.alertService.alert(AlertType.Warning, {
          ClientMessage: DialogMessage.RowMustSelected
        });
        return false;
      }
      
      if (confirm(DialogMessage.ConfirmQuestion)) {

        let list = this.selectionRows.selected;

        list.forEach(x=>x.StatusId = activityStatus);

        await this.supplierConnectionService.UpdateReportedActivityList(list);

        this.onLoadData();
     }
      
    } catch (error) {
      this.alertService.error(error);
    }
   

  }

  async onWorkplanConfirm(dataRow:IReportedActivity){

    try {
      
      if (confirm(DialogMessage.ConfirmQuestion)) {

      dataRow.StatusId = enmActivityStatus.WorkPlansConfirmed;

      let result = await this.projectManagerService.updateActivity(dataRow);

      this.updateItemDataRow(dataRow,result);

     }
      
    } catch (error) {
      this.alertService.error(error);
    }
   

  }

   async onUpdateActivity(dataRow:IReportedActivity) {

    try {

      const dialogRef = this.dialog.open(DialogCoordinatorActivitiesComponent, {
        disableClose: true,
        width: this.layoutService.IsXLarge ? '50%' : '70%',
        height: this.layoutService.IsXLarge ? '70%' : '70%',
        data: {
          object: Object.assign({}, dataRow)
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
