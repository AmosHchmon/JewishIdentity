import { SelectionModel } from '@angular/cdk/collections';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { AlertType } from 'app/core/enums/alert.enum';
import { AlertService } from 'app/core/services/alert.service';
import { DialogMessage } from 'app/core/static/messages';
import { ListService } from 'app/shared/services/data-service/list.service';
import { LayoutService } from 'app/shared/services/layout.service';
import { IActivity } from 'app/views/admin/model/activity';
import { ActivityService } from '../../services/activity.service';
import { DialogActivityComponent } from './dialog-activity/dialog-activity.component';
import * as _ from 'lodash';

@Component({
  selector: 'app-activity',
  templateUrl: './activity.component.html',
  styleUrls: ['./activity.component.scss']
})
export class ActivityComponent implements OnInit {

  @ViewChild(MatSort) matSort: MatSort
  @ViewChild(MatPaginator) paginator: MatPaginator;
  public displayColumns = ['select', 'Name','Description'];
  public ActivityDS: MatTableDataSource<IActivity>;
  public ActivityList: Array<IActivity>;
  public selectionRows = new SelectionModel<IActivity>(false, []);
  constructor(private activityService: ActivityService,
    private alertService: AlertService,
     public layoutService :LayoutService ,
     private listService: ListService,
    public dialog: MatDialog) { }

  async ngOnInit() {

    try {

      this.ActivityList = await this.activityService.getActivities();

      this.ActivityDS = new MatTableDataSource(this.ActivityList);

      this.ActivityDS.sort = this.matSort;

      this.ActivityDS.paginator = this.paginator;

    } catch (e) {
      this.alertService.error(e);
    }
  }

  async onAddActivity() {

    try {

      const dialogRef = this.dialog.open(DialogActivityComponent, {
        disableClose: true,
       width: this.layoutService.IsXLarge ? '30%' : '40%',
        height: this.layoutService.IsXLarge ? '50%' : '70%',
        data: {
          object: < IActivity > {
          }
        }
      });

      dialogRef.afterClosed().subscribe(async (result: IActivity) => {
        try {

          if (result instanceof Object) {

            await this.activityService.createItem(result);

            await this.onLoadData();

            this.alertService.alert(AlertType.Success, {
              ClientMessage: DialogMessage.SuccessSave,
            });
          }
        } catch (error) {
          this.alertService.error(error);
        }

      });
    } catch (e) {
      this.alertService.error(e);
    }

  }

  async onUpdateActivity() {

    try {

      if (this.selectionRows.selected.length === 0) {
        this.alertService.alert(AlertType.Warning, {
          ClientMessage: DialogMessage.RowMustSelected
        });
        return false;
      }

      const dialogRef = this.dialog.open(DialogActivityComponent, {
        disableClose: true,
       width: this.layoutService.IsXLarge ? '30%' : '40%',
        height: this.layoutService.IsXLarge ? '50%' : '70%',
        data: {
          object: Object.assign({}, _.first(this.selectionRows.selected))
        }
      });

      dialogRef.afterClosed().subscribe(async (result: IActivity) => {
        try {

          if (result instanceof Object) {

            await this.activityService.updateItem(result);

            this.alertService.alert(AlertType.Success, {
              ClientMessage: DialogMessage.SuccessSave,
            });
            
            await this.onLoadData();

          }

        } catch (error) {
          this.alertService.error(error);
        }

      });
    } catch (e) {
      this.alertService.error(e);
    }

  }


  async onDeleteActivity() {

    try {
      if (this.selectionRows.selected.length === 0) {
        this.alertService.alert(AlertType.Warning, {
          ClientMessage: DialogMessage.RowMustSelected
        });
        return false;
      }

      if (confirm(DialogMessage.ConfirmQuestion)) {

         await this.activityService.deleteItem(_.first(this.selectionRows.selected).Id);

         await this.onLoadData();
      }

    } catch (error) {
      console.log(error);
    }
  }

  async onLoadData() {

      this.ActivityList = await this.activityService.getActivities();

      this.ActivityDS = new MatTableDataSource(this.ActivityList);

      this.ActivityDS.sort = this.matSort;

      this.ActivityDS.paginator = this.paginator;

       this.selectionRows.selected.length = 0;

       this.listService.resetList();
  }

  applyFilter(filterValue: string) {

    filterValue = filterValue.trim(); // Remove whitespace

    filterValue = filterValue.toLowerCase(); // MatTableDataSource defaults to lowercase matches

    this.ActivityDS.filter = filterValue;

    this.ActivityDS.paginator = this.paginator;

    this.ActivityDS.sort = this.matSort;
  }

}
