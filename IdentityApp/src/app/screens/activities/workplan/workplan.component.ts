import { Component, OnInit, ViewChild } from '@angular/core';
import { AlertService } from 'src/app/core/services/alert.service';
import { enmActivitiesView } from 'src/app/shared/enums/state.enum';
import { MobileService } from '../../services/mobile.service';
import { IReportedActivity } from '../../model/reported-activity';
import { AppContextService } from 'src/app/shared/services/app-context.service';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';

@Component({
  templateUrl: './workplan.component.html',
  styleUrls: ['./workplan.component.scss']
})
export class WorkplanComponent implements OnInit {

  public lat = 31.769485838955802;
  public lng = 35.221232862579264;
  public zoom = 10;
  public selectedView = enmActivitiesView.map;
  public location: string;
  activities:Array<IReportedActivity> = [];
  @ViewChild('addresstext') addresstext: any;
  public SupplierActivitiesDS: MatTableDataSource<IReportedActivity>;
  public SupplierActivitiesList: Array<IReportedActivity>;
@ViewChild(MatSort) matSort: MatSort
  @ViewChild(MatPaginator) paginator: MatPaginator;
  public displayColumns = ['Id','ActivityTypeName','Content','Status','Date','Duration', 'Location','IsDone','actions'];


  constructor(private alertService: AlertService,
    public appCtx:AppContextService,
  public mobileService:MobileService) { }

  async ngOnInit() {

    try {

      await this.onLoadData();

    } catch (error) {
       this.alertService.error(error);

    }

  }


  ngAfterViewInit(): void {

    this.getPlaceAutocomplete();

  }

   async onLoadData(){

      try {

      this.SupplierActivitiesList = await this.mobileService.getReportedActivities(this.appCtx.SupplierConnectionId);

      this.SupplierActivitiesDS = new MatTableDataSource(this.SupplierActivitiesList);

      this.SupplierActivitiesDS.sort = this.matSort;

      this.SupplierActivitiesDS.paginator = this.paginator;

      }catch (e) {
        this.alertService.error(e);
      }

    }

   private getPlaceAutocomplete() {
        const autocomplete = new google.maps.places.Autocomplete(this.addresstext.nativeElement)
        google.maps.event.addListener(autocomplete, 'place_changed', () => {
          const place = autocomplete.getPlace();

            console.log(place);
            this.lat = place.geometry.location.lat();
            this.lng = place.geometry.location.lng();
            this.zoom = 15;
        });
  }

}


