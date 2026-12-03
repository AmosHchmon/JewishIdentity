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
import { enmActivitiesView } from '../../enum/activities-view.enum';
import { IReportedActivity } from '../../model/IReportedActivity';
import { IReportedAggregate } from '../../model/IReportedAggregate';
import { ProjectManagerService } from '../../services/project-manager.service';
import { ElementRef } from '@angular/core';
import { DialogMessage } from 'app/core/static/messages';
import { AlertType } from 'app/core/enums/alert.enum';
@Component({
  selector: 'app-approve-activities',
  templateUrl: './approve-activities.component.html',
  styleUrls: ['./approve-activities.component.scss']
})
export class ApproveActivitiesComponent implements OnInit {

  @ViewChild(MatSort) matSort: MatSort
  @ViewChild(MatPaginator) paginator: MatPaginator;
   @ViewChild('excelFileInput') excelFileInput: ElementRef;
  public selectedView = enmActivitiesView.list;
  public displayColumns = ['AssignerName','Total', 'Done','ManagerPending','actions'];
  public ReportedActivityDS: MatTableDataSource<IReportedAggregate>;
  public ReportedActivityList: Array<IReportedAggregate>;
  public ProjectReportedActivities: Array<IReportedActivity>;
  public selectionRows = new SelectionModel<IReportedAggregate>(false, []);
  public connectionId: string;
  public lat = 31.769485838955802;
  public lng = 35.221232862579264;
  public zoom = 10;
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

        navigator.geolocation.getCurrentPosition(async (pos) => {

          try {

            this.lng = +pos.coords.longitude;

            this.lat = +pos.coords.latitude;
          
          } catch (e) {
            console.log(e);
            
          }
        });
        
        this.appCtx.FilterStartDate ??= this.startDate;

        this.appCtx.FilterEndDate ??= this.endDate;

         await this.onLoadData();
  
      } catch (e) {
        this.alertService.error(e);
      }
    }

    async onLoadData(){

      try {
        
      this.ReportedActivityList = await this.projectManagerService.GetTotalReportedActivities(this.appCtx.SupplierConnectionId,this.appCtx.FilterStartDate,this.appCtx.FilterEndDate);
  
      this.ReportedActivityDS = new MatTableDataSource(this.ReportedActivityList);

      this.ReportedActivityDS.sort = this.matSort;

        this.ReportedActivityDS.paginator = this.paginator;
        
        this.ProjectReportedActivities = await this.projectManagerService.getReportedActivities(this.appCtx.SupplierConnectionId);

      }catch (e) {
        this.alertService.error(e);
      }

    }
    //#endregion

     //#region [events]
  
  onRouteCoordinatorReproted(coordinatorId: string) {

    this.appCtx.CoordinatorId = coordinatorId;

    this.router.navigate(["supplier/coordinator-activities"])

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

   onDownloadExcel(){
   this.projectManagerService.downloadActivitiesExcel()
      .then(response => response.blob())
      .then(blob => URL.createObjectURL(blob))
      .then(url => {
        window.open(url, '_blank');
      })
      .catch((e) => {
        this.alertService.error(e);
      });
   }

   onTriggerExcel(){

        this.excelFileInput.nativeElement.click();
  }

async onExportExcel(event:Event){

  try {

    const target = (<HTMLInputElement>event.target);

    await this.projectManagerService.uploadExcelActivities(target.files,this.appCtx.SupplierConnectionId)

    this.alertService.alert(AlertType.Success, {ClientMessage: DialogMessage.SuccessSave});

    await this.onLoadData();

  } catch (e) {

    this.alertService.error(e);

  }

}

  //#endregion
 

}
