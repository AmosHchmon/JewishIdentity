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
import { IPeakEvent } from '../../model/peak-event';
import { PeakEventService } from '../../services/peak-event.service';
import { DialogPeakEventComponent } from './dialog-peak-event/dialog-peak-event.component';
import * as _ from 'lodash';

@Component({
  selector: 'app-peak-event',
  templateUrl: './peak-event.component.html',
  styleUrls: ['./peak-event.component.scss']
})
export class PeakEventComponent implements OnInit {

  @ViewChild(MatSort) matSort: MatSort
  @ViewChild(MatPaginator) paginator: MatPaginator;
  public displayColumns = ['select', 'Name','Description'];
  public PeakEventDS: MatTableDataSource<IPeakEvent>;
  public PeakEventList: Array<IPeakEvent>;
  public selectionRows = new SelectionModel<IPeakEvent>(false, []);
  constructor(private peakEventService: PeakEventService,
    private alertService: AlertService,
     public layoutService :LayoutService ,
     private listService: ListService,
    public dialog: MatDialog) { }

  async ngOnInit() {

    try {

      this.PeakEventList = await this.peakEventService.getEvents();

      this.PeakEventDS = new MatTableDataSource(this.PeakEventList);

      this.PeakEventDS.sort = this.matSort;

      this.PeakEventDS.paginator = this.paginator;

    } catch (e) {
      this.alertService.error(e);
    }
  }

  async onAddPeakEvent() {

    try {

      const dialogRef = this.dialog.open(DialogPeakEventComponent, {
        disableClose: true,
       width: this.layoutService.IsXLarge ? '30%' : '40%',
        height: this.layoutService.IsXLarge ? '50%' : '70%',
        data: {
          object: < IPeakEvent > {
          }
        }
      });

      dialogRef.afterClosed().subscribe(async (result: IPeakEvent) => {
        try {

          if (result instanceof Object) {

            await this.peakEventService.createItem(result);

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

  async onUpdatePeakEvent() {

    try {

      if (this.selectionRows.selected.length === 0) {
        this.alertService.alert(AlertType.Warning, {
          ClientMessage: DialogMessage.RowMustSelected
        });
        return false;
      }

      const dialogRef = this.dialog.open(DialogPeakEventComponent, {
        disableClose: true,
       width: this.layoutService.IsXLarge ? '30%' : '40%',
        height: this.layoutService.IsXLarge ? '50%' : '70%',
        data: {
          object: Object.assign({}, _.first(this.selectionRows.selected))
        }
      });

      dialogRef.afterClosed().subscribe(async (result: IPeakEvent) => {
        try {

          if (result instanceof Object) {

            await this.peakEventService.updateItem(result);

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


  async onDeletePeakEvent() {

    try {
      if (this.selectionRows.selected.length === 0) {
        this.alertService.alert(AlertType.Warning, {
          ClientMessage: DialogMessage.RowMustSelected
        });
        return false;
      }

      if (confirm(DialogMessage.ConfirmQuestion)) {

         await this.peakEventService.deleteItem(_.first(this.selectionRows.selected).Id);

         await this.onLoadData();
      }

    } catch (error) {
      console.log(error);
    }
  }

  async onLoadData() {

      this.PeakEventList = await this.peakEventService.getEvents();

      this.PeakEventDS = new MatTableDataSource(this.PeakEventList);

      this.PeakEventDS.sort = this.matSort;

      this.PeakEventDS.paginator = this.paginator;

       this.selectionRows.selected.length = 0;

       this.listService.resetList();
  }

  applyFilter(filterValue: string) {

    filterValue = filterValue.trim(); // Remove whitespace

    filterValue = filterValue.toLowerCase(); // MatTableDataSource defaults to lowercase matches

    this.PeakEventDS.filter = filterValue;

    this.PeakEventDS.paginator = this.paginator;

    this.PeakEventDS.sort = this.matSort;
  }

}

