import { ListService } from 'app/shared/services/data-service/list.service';
import { DialogProjectComponent } from './dialog-project/dialog-project.component';
import { ProjectService } from './../../services/project.service';
import { IProject } from './../../model/project';
import { SelectionModel } from '@angular/cdk/collections';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { AlertType } from 'app/core/enums/alert.enum';
import { AlertService } from 'app/core/services/alert.service';
import { DialogMessage } from 'app/core/static/messages';
import * as _ from 'lodash';
import { LayoutService } from 'app/shared/services/layout.service';

@Component({
  selector: 'app-project',
  templateUrl: './project.component.html',
  styleUrls: ['./project.component.scss']
})
export class ProjectComponent implements OnInit {
  @ViewChild(MatSort) matSort: MatSort
  @ViewChild(MatPaginator) paginator: MatPaginator;
  public displayColumns = ['select', 'TenderId', 'Name','Description','Date'];
  public projectDS: MatTableDataSource<IProject>;
  public projectList: Array<IProject>;
  public selectionRows = new SelectionModel<IProject>(false, []);
  constructor(private projectService: ProjectService,
    private alertService: AlertService,
    public layoutService :LayoutService ,
    public listService:ListService,
    public dialog: MatDialog) { 
    }

  async ngOnInit() {

    try {

      this.projectList = await this.projectService.getProjectList();

      this.projectDS = new MatTableDataSource(this.projectList);

      this.projectDS.sort = this.matSort;

      this.projectDS.paginator = this.paginator;

    } catch (e) {
      this.alertService.error(e);
    }
  }

  async onAddProject() {

    try {

      const dialogRef = this.dialog.open(DialogProjectComponent, {
        disableClose: true,
        width: this.layoutService.IsXLarge ? '30%' : '40%',
        height: this.layoutService.IsXLarge ? '50%' : '70%',
        data: {
          object: < IProject > {
          }
        }
      });

      dialogRef.afterClosed().subscribe(async (result: IProject) => {
        try {

          if (result instanceof Object) {

            await this.projectService.createItem(result);

            await this.onLoadData();

            this.alertService.alert(AlertType.Success, {
              ClientMessage: DialogMessage.SuccessSave,
            });

            this.selectionRows.selected.length = 0;
          }
        } catch (error) {
          this.alertService.error(error);
        }

      });
    } catch (e) {
      this.alertService.error(e);
    }

  }

  async onUpdateProject() {

    try {

      if (this.selectionRows.selected.length === 0) {
        this.alertService.alert(AlertType.Warning, {
          ClientMessage: DialogMessage.RowMustSelected
        });
        return false;
      }

      const dialogRef = this.dialog.open(DialogProjectComponent, {
        disableClose: true,
       width: this.layoutService.IsXLarge ? '30%' : '40%',
        height: this.layoutService.IsXLarge ? '50%' : '70%',
        data: {
          object: Object.assign({}, _.first(this.selectionRows.selected))
        }
      });

      dialogRef.afterClosed().subscribe(async (result: IProject) => {
        try {

          if (result instanceof Object) {

            await this.projectService.updateItem(result);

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

  async onDeleteProject() {

    try {

      if (this.selectionRows.selected.length === 0) {
        this.alertService.alert(AlertType.Warning, {
          ClientMessage: DialogMessage.RowMustSelected
        });
        return false;
      }

      if (confirm(DialogMessage.ConfirmQuestion)) {

         await this.projectService.deleteItem(_.first(this.selectionRows.selected).Id);

         await this.onLoadData();
       
      }

    } catch (error) {
      console.log(error);
    }
  }

  async onLoadData() {

      this.projectList = await this.projectService.getProjectList();

      this.projectDS = new MatTableDataSource(this.projectList);

      this.projectDS.sort = this.matSort;

      this.projectDS.paginator = this.paginator;

      this.selectionRows.selected.length = 0;

      this.listService.resetList();
  }

  applyFilter(filterValue: string) {

    filterValue = filterValue.trim(); // Remove whitespace

    filterValue = filterValue.toLowerCase(); // MatTableDataSource defaults to lowercase matches

    this.projectDS.filter = filterValue;

    this.projectDS.paginator = this.paginator;

    this.projectDS.sort = this.matSort;
  }

}
