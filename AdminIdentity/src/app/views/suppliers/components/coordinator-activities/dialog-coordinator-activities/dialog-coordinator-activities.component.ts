import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { AlertService } from 'app/core/services/alert.service';
import { IDialogModel } from 'app/shared/models/dialog.model';
import { ListService } from 'app/shared/services/data-service/list.service';
import { IReportedActivity } from 'app/views/suppliers/model/IReportedActivity';
import { ProjectManagerService } from 'app/views/suppliers/services/project-manager.service';

@Component({
  selector: 'app-dialog-coordinator-activities',
  templateUrl: './dialog-coordinator-activities.component.html',
  styleUrls: ['./dialog-coordinator-activities.component.scss']
})
export class DialogCoordinatorActivitiesComponent implements OnInit {

  @ViewChild('addresstext') addresstext: any;
  
  
  constructor(@Inject(MAT_DIALOG_DATA) public data:IDialogModel<IReportedActivity>,
  public dialogRef: MatDialogRef<DialogCoordinatorActivitiesComponent>,
  public projectManagerService: ProjectManagerService,
  public listService: ListService,
   public alertService: AlertService) { }

  ngOnInit(): void {
  }

   ngAfterViewInit(): void {

    this.getPlaceAutocomplete();

  }
  async onItemSave(){

    try {

      await this.projectManagerService.updateActivity(this.data.object);

     this.dialogRef.close(this.data.object);
     
    } catch (error) {
      this.alertService.error(error);
    }

  }

   private getPlaceAutocomplete() {
        const autocomplete = new google.maps.places.Autocomplete(this.addresstext.nativeElement)
        google.maps.event.addListener(autocomplete, 'place_changed', () => {
          const place = autocomplete.getPlace();
            console.log(place);
            console.log(place.geometry.location.lat());
        });
    }

}
