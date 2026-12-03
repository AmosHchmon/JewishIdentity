import { AgmMap, MapsAPILoader } from '@agm/core';
import { AfterViewInit, Component, ElementRef, Inject, NgZone, OnInit, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { AlertService } from 'app/core/services/alert.service';
import { IDialogModel } from 'app/shared/models/dialog.model';
import { ListService } from 'app/shared/services/data-service/list.service';
import { DialogCoordinatorActivitiesComponent } from 'app/views/suppliers/components/coordinator-activities/dialog-coordinator-activities/dialog-coordinator-activities.component';
import { IReportedActivity } from 'app/views/suppliers/model/IReportedActivity';
import { ProjectManagerService } from 'app/views/suppliers/services/project-manager.service';

@Component({
  selector: 'app-activity-details',
  templateUrl: './activity-details.component.html',
  styleUrls: ['./activity-details.component.scss']
})
export class ActivityDetailsComponent implements OnInit {

  constructor(@Inject(MAT_DIALOG_DATA) public data:IDialogModel<IReportedActivity>,
  public dialogRef: MatDialogRef<DialogCoordinatorActivitiesComponent>,
  public projectManagerService: ProjectManagerService,
   public listService: ListService,
   public alertService: AlertService) { }

  ngOnInit(): void {
  }

  async onItemSave(){

    try {

      await this.projectManagerService.updateActivity(this.data.object);

     this.dialogRef.close(this.data.object);
     
    } catch (error) {
      this.alertService.error(error);
    }

  }

}

