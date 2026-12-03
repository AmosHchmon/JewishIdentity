import { ICity } from './../../../shared/model/city';
import { MobileService } from './../../services/mobile.service';
import { Component, OnInit, ViewChild } from '@angular/core';
import { ddlListItem } from 'src/app/shared/model/drop-down-item';
import { ListService } from 'src/app/shared/services/list.service';
import { IReportedActivity } from '../../model/reported-activity';
import { AppContextService } from 'src/app/shared/services/app-context.service';
import { AlertService } from 'src/app/core/services/alert.service';
import { AlertType } from 'src/app/core/enums/alert.enum';
import { ToastrService } from 'ngx-toastr';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { IConnectionActivity } from '../../model/connection-activity';
import { DialogMessage } from 'src/app/core/static/messages';
import { FormControl, Validators } from '@angular/forms';
import { MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { enmListType } from 'src/app/shared/enums/list-type.enum';
import { IListItem } from 'src/app/shared/model/list-item';

@Component({
  selector: 'app-activity-details',
  templateUrl: './activity-details.component.html',
  styleUrls: ['./activity-details.component.scss']
})
export class ActivityDetailsComponent implements OnInit {

  public activitiesList: Array<IConnectionActivity> = [];
  public citiesList: Array<ICity> = [];
  public filteredOptions: Array<ICity> = [];
  public activity:IReportedActivity = { ContactPhoneNumber : this.appCtx.Member.PhoneNumber};
  public autoCompleteCtrl = new FormControl('', Validators.required);
  public City: ICity = {};
  @ViewChild('addresstext') addresstext: any;
  public inspectStatusList :Array<IListItem> = [];


  constructor(public listService: ListService,
    public router: Router,
    private route: ActivatedRoute,
    public appCtx:AppContextService,
    private alertService:AlertService,
    private toasterService: ToastrService,
    public mobileService:MobileService) { }

  async ngOnInit(){

    try {

      this.router.routeReuseStrategy.shouldReuseRoute = () => false;

      const id = this.route.snapshot.paramMap.get('id');

      if (id) {

        this.activity = await this.mobileService.getActivityItem(id);

        if (this.activity.IsDone)
           this.autoCompleteCtrl.disable();

      }

      this.activity.SupplierConnectionId = this.appCtx.SupplierConnectionId;

      this.activitiesList = await this.mobileService.getActivitiesList(this.appCtx.SupplierConnectionId);

      this.inspectStatusList = await this.listService.GetListByType(enmListType.InspectStatus);

      this.citiesList = await this.listService.getCities();

      this.filteredOptions = [...this.citiesList];

      this.City = this.citiesList.find(x => x.CityCode == this.activity?.CityId);

      this.autoCompleteCtrl.valueChanges.subscribe(
        (value: any) => {
          if (!(value instanceof Object) && (value != undefined)) {
            this.filteredOptions = this.filter(value);
          }
        }
      );



    } catch (error:any) {
      this.alertService.error(error);
    }
  }

  ngAfterViewInit(): void {

    this.getPlaceAutocomplete();

  }

   private getPlaceAutocomplete() {
        const autocomplete = new google.maps.places.Autocomplete(this.addresstext.nativeElement)
        google.maps.event.addListener(autocomplete, 'place_changed', () => {
          const place = autocomplete.getPlace();
          this.activity.Location = place.formatted_address;
          this.activity.Latitude = place.geometry.location.lat();
          this.activity.Longitude = place.geometry.location.lng();


            console.log(place);
            console.log(place.geometry.location.lat());
        });
  }

  async onSaveActivity(){

    try {

      if (!this.checkValidateTiming()) {
        return false;
      }

      this.activity.ActivityId = this.activitiesList.find(x => x.Id == this.activity.ConnectionActivityId)?.ActivityId;

      if(this.activity.Id){

        await this.mobileService.updateActivityItem(this.activity);

        this.toasterService.success("הפעילות עודכנה בהצלחה.");

      }else{

        await this.mobileService.createActivityItem(this.activity);

        this.toasterService.success("הפעילות נוצרה בהצלחה.");

        this.router.navigate(['activities/calendar']);
      }


    } catch (error:any) {
      this.alertService.error(error);

    }

  }

   async onDoneReported(){

     try {

       if (new Date(this.activity.Date) > new Date())
       {
          this.alertService.alert(AlertType.Warning, {
              ClientMessage: "לא ניתן לדווח תאריך עתידי."
            });
            return false;
        }

      if (!this.activity.ActualParticipants) {
            this.alertService.alert(AlertType.Warning, {
              ClientMessage: "יש להזין מספר משתתפים בפועל."
            });
            return false;
       }

      if (!this.checkValidateTiming()) {
        return false;
      }

       if(!confirm(DialogMessage.ConfirmQuestion)){
         return false;
       }

       this.activity.ActivityId = this.activitiesList.find(x => x.Id == this.activity.ConnectionActivityId)?.ActivityId;

       this.activity.IsDone = true;

      this.activity = await this.mobileService.doneActivityItem(this.activity);

      this.toasterService.success("הפעילות עודכנה בהצלחה.");

      this.router.navigate(['activities/calendar']);

    } catch (error:any) {
      this.alertService.error(error);

    }

  }

   async onVerifyReported(){

     try {

       if(!confirm(DialogMessage.ConfirmQuestion)){
         return false;
       }

      this.activity = await this.mobileService.verifyActivityItem(this.activity);

      this.toasterService.success("הפעילות עודכנה בהצלחה.");

      this.router.navigate(['activities/calendar']);

    } catch (error:any) {
      this.alertService.error(error);

    }

  }

  //#region [private methods]
    filter(name: string): ICity[] {
      return this.citiesList.filter(option => option.CityName.toLowerCase().indexOf(name.toLowerCase()) !== -1);
    }

    onDisplayFn(city?: ICity): string | undefined {
      return city ? city.CityName : undefined;
    }

    onOptionSelected(event: MatAutocompleteSelectedEvent) {
      this.activity.CityId = event.option.value.CityCode;
    }

  checkValidateTiming(): boolean {
    if (this.activity.EndTime && this.activity.StartTime) {

      let hourStart, hourEnd, minutesStart, minutesEnd;
      let result: boolean;

      hourStart = parseInt(this.activity.StartTime.split(':')[0]);
      hourEnd = parseInt(this.activity.EndTime.split(':')[0]);

      if (hourEnd != hourStart) {
        result = hourEnd > hourStart;
      } else {
        minutesStart = parseInt(this.activity.StartTime.split(':')[1]);
        minutesEnd = parseInt(this.activity.EndTime.split(':')[1]);
        result = minutesEnd > minutesStart;
      }

      if (!result) {
        this.alertService.alert(AlertType.Warning, { ClientMessage: DialogMessage.NoValidateTiming })
        return result;
      }

    }
    return true;
  }

  //#endregion

}
