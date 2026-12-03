import { SelectionModel } from '@angular/cdk/collections';
import { Component, NgZone, OnInit, ViewChild } from '@angular/core';
import { MatCheckboxChange } from '@angular/material/checkbox';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { AlertType } from 'app/core/enums/alert.enum';
import { ActivityConditionType, enmActivityStatus, enmListType } from 'app/core/enums/list-type.enum';
import { AlertService } from 'app/core/services/alert.service';
import { DialogMessage } from 'app/core/static/messages';
import { AppContextService } from 'app/shared/services/app-context.service';
import { LayoutService } from 'app/shared/services/layout.service';
import { SupplierConnectionService } from 'app/views/planning/services/supplier-connection.service';
import { IReportedActivity } from '../../../suppliers/model/IReportedActivity';
import { enmActivitiesView } from 'app/views/suppliers/enum/activities-view.enum';
import { ISupplierConnection } from '../../model/supplier-conection';
import { ddlListItem } from 'app/shared/models/drop-down-item';
import { ListService } from 'app/shared/services/data-service/list.service';
import { IListItem } from 'app/shared/models/list-item';
import { ActivityDetailsComponent } from 'app/shared/app-components/activity-details/activity-details.component';

@Component({
  selector: 'app-workplan-activities',
  templateUrl: './workplan-activities.component.html',
  styleUrls: ['./workplan-activities.component.scss']
})
export class WorkplanActivitiesComponent implements OnInit {

 @ViewChild(MatSort) matSort: MatSort
  @ViewChild(MatPaginator) paginator: MatPaginator;
  public displayColumns = ['Id','ActivityTypeName','Content','Status','Date','Duration', 'Location','IsDone','actions'];
  public SupplierActivitiesDS: MatTableDataSource<IReportedActivity>;
  public SupplierActivitiesList: Array<IReportedActivity>;
  public activitiesList: Array<ddlListItem> = [];
  public activityStatusList: Array<IListItem> = [];
  public activityTypeFilter: number;
  public activityStatusFilter: number;
  public selectionRows = new SelectionModel<IReportedActivity>(false, []);
  public connectionId: string;
  public selectedView = enmActivitiesView.list;
  public connectionDetails:ISupplierConnection = {};
  public startDate: Date = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  public endDate: Date = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0);
  constructor(private supplierConnectionService: SupplierConnectionService,
    public appCtx:AppContextService,
    private alertService: AlertService,
    public layoutService: LayoutService,
    public listService: ListService,
    public route: ActivatedRoute,
     public router: Router,
    public dialog: MatDialog) { }
    //#region [life cycle hooks]
    async ngOnInit() {

      try {

        this.appCtx.FilterStartDate ??= this.startDate;

        this.appCtx.FilterEndDate ??= this.endDate;

        this.appCtx.SupplierConnectionId = this.route.snapshot.queryParamMap.get("id");

        this.activitiesList = await this.listService.getActivitiesList();

        this.activityStatusList = await (await this.listService.GetListByType(enmListType.ActivityStatus)).filter(x=>x.Key < enmActivityStatus.ApprovalPassed);

         await this.onLoadData();
  
      } catch (e) {
        this.alertService.error(e);
      }
    }

    async onLoadData(){

      try {
        
      this.SupplierActivitiesList = await this.supplierConnectionService.GetWorkplanActivities(this.appCtx.SupplierConnectionId,this.appCtx.FilterStartDate,this.appCtx.FilterEndDate,this.activityStatusFilter,this.activityTypeFilter);
  
      this.SupplierActivitiesDS = new MatTableDataSource(this.SupplierActivitiesList);

      this.SupplierActivitiesDS.sort = this.matSort;

      this.SupplierActivitiesDS.paginator = this.paginator;

      }catch (e) {
        this.alertService.error(e);
      }

    }
    //#endregion

     //#region [events]
  
  async onViewActivity(dataRow:IReportedActivity) {

    try {
      
      const dialogRef = this.dialog.open(ActivityDetailsComponent, {
        disableClose: true,
        width: this.layoutService.IsXLarge ? '50%' : '70%',
        height: this.layoutService.IsXLarge ? '70%' : '70%',
        data: {
          object: Object.assign({Readonly:true}, dataRow)
        }
      });

    } catch (e) {
      this.alertService.error(e);
    }

  }
  
   applyFilter(filterValue: string) {

    filterValue = filterValue.trim(); // Remove whitespace

    filterValue = filterValue.toLowerCase(); // MatTableDataSource defaults to lowercase matches

    this.SupplierActivitiesDS.filter = filterValue;

    this.SupplierActivitiesDS.paginator = this.paginator;

    this.SupplierActivitiesDS.sort = this.matSort;
  }

  //#endregion

   //#region [methods]

  //#endregion
 

}
