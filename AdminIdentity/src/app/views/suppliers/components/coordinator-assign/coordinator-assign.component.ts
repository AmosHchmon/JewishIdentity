import {
  Component,
  OnInit,
  QueryList,
  ViewChild,
  ViewChildren
} from '@angular/core';
import {
  MatDialog
} from '@angular/material/dialog';
import {
  MatPaginator
} from '@angular/material/paginator';
import {
  MatSort
} from '@angular/material/sort';
import {
  MatTableDataSource
} from '@angular/material/table';
import {
  ActivatedRoute,
  Router
} from '@angular/router';
import {
  BaseForm
} from 'app/core/abstract/base-form';
import {
  AlertService
} from 'app/core/services/alert.service';
import {
  ListService
} from 'app/shared/services/data-service/list.service';
import {
  LayoutService
} from 'app/shared/services/layout.service';
import {
  IConnectionActivity
} from 'app/views/planning/model/connection-activity';
import {
  ISupplierConnection
} from 'app/views/planning/model/supplier-conection';
import {
  SupplierConnectionService
} from 'app/views/planning/services/supplier-connection.service';
import {
  ICoordinator
} from '../../model/ICoordinator';
import {
  ProjectManagerService
} from '../../services/project-manager.service';
import * as _ from 'lodash';
import { AlertType } from 'app/core/enums/alert.enum';
import { DialogMessage } from 'app/core/static/messages';
import { DialogAddCoordinatorComponent } from './dialog-add-coordinator/dialog-add-coordinator.component';
import { MatSelect, MatSelectChange } from '@angular/material/select';
import { MatOption } from '@angular/material/core';

@Component({
  selector: 'app-coordinator-assign',
  templateUrl: './coordinator-assign.component.html',
  styleUrls: ['./coordinator-assign.component.scss']
})
export class CoordinatorAssignComponent extends BaseForm implements OnInit {

  @ViewChild('activitySort') activitySort: MatSort
  @ViewChild('activityPaginator') activityPaginator: MatPaginator;
  @ViewChildren('select') select: QueryList<MatSelect>;
  @ViewChildren('matAllOption') matAllOption: QueryList<MatOption>;


  public activityDisplayColumns = ['ActivityName',  'UnitCost', 'TotalBudget','Used', 'Remind', 'coordinators', 'actions'];

  public activitiesDS: MatTableDataSource < IConnectionActivity > ;

  public activitiesList: Array < IConnectionActivity > = [];

  public projectCoordinators: Array < ICoordinator > = [];

  public connectionId: string;
  public connectionDetails: ISupplierConnection = {};
  public selectedCoordinators: Array < string > = [];


  constructor(private projectManagerService: ProjectManagerService,
    private supplierConnectionService: SupplierConnectionService,
    private alertService: AlertService,
    public layoutService: LayoutService,
    public listService: ListService,
    public route: ActivatedRoute,
    public router: Router,
    public dialog: MatDialog) {
    super();
  }

  async ngOnInit() {

    try {


      this.connectionId = this.route.snapshot.queryParamMap.get("id");

      this.connectionDetails = await this.supplierConnectionService.getSupplierConnection(this.connectionId);

      await this.loadActivitiesData();

      this.projectCoordinators = await this.projectManagerService.getProjectCoordinators(this.connectionId);

    } catch (e) {
      this.alertService.error(e);
    }
  }

  async loadActivitiesData() {

    this.activitiesList = await this.supplierConnectionService.getConnectionActivities(this.connectionDetails.Id);

    this.activitiesDS = new MatTableDataSource(this.activitiesList);

    this.activitiesDS.sort = this.activitySort;

    this.activitiesDS.paginator = this.activityPaginator;

  }

  onChange($event:MatSelectChange,row: IConnectionActivity){
      this.selectedCoordinators = $event.value;
  }

  onOpenedChange($event,row: IConnectionActivity){
    console.log(row);
    console.log($event);
    if($event){
      this.selectedCoordinators = row.Coordinators;
    }
  }

  onToggleSelection($event:any) {

    var selectId = $event?.currentTarget?.offsetParent?.id;

    if(selectId){

      var select = this.select.find(x=> selectId.includes(x.id));
      
      var matOptionSelected = this.matAllOption.find((x:any)=> selectId.includes(x._parent._id));
      
      if(matOptionSelected.selected){
        select.options.forEach((item: MatOption) => item.select());
      }else{
        select.options.forEach((item: MatOption) => item.deselect())
      }

    }
    
  }

  async onSelectionChanged(row: IConnectionActivity) {

    try {

      if (!_.isEqual(row.Coordinators, this.selectedCoordinators.filter(x=>x != '0'))) {

        await this.projectManagerService.assignCoordinators(this.selectedCoordinators.filter(x=>x != '0'),row.Id)

        await this.loadActivitiesData();

        this.alertService.alert(AlertType.Success, {
          ClientMessage: DialogMessage.SuccessSave,
        });
      }

    } catch (error) {
      this.alertService.error(error);
    }

  }

  onAddCoordinator(){

    const dialogRef = this.dialog.open(DialogAddCoordinatorComponent, {
      disableClose: true,
      width: this.layoutService.IsXLarge ? '30%' : '60%',
      height: this.layoutService.IsXLarge ? '50%' : '70%',
      data: {
        object: this.connectionId
      }
    });

    dialogRef.afterClosed().subscribe(async (result: boolean) => {
      
      try {

        if (result) {

          this.projectCoordinators = await this.projectManagerService.getProjectCoordinators(this.connectionId);

        }
      } catch (error) {
        this.alertService.error(error);
      }

    });
  }

}