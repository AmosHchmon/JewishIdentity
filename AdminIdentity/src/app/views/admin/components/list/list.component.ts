import { DialogListitemComponent } from './dialog-listitem/dialog-listitem.component';
import { DialogListtypeComponent } from './dialog-listtype/dialog-listtype.component';
import { ListService } from './../../../../shared/services/data-service/list.service';
import { SelectionModel } from '@angular/cdk/collections';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { AlertService } from 'app/core/services/alert.service';
import { IListType } from 'app/shared/models/list-type';
import { IListItem } from 'app/shared/models/list-item';
import { MatDialog } from '@angular/material/dialog';
import { AlertType } from 'app/core/enums/alert.enum';
import { DialogMessage } from 'app/core/static/messages';
import * as _ from 'lodash';
import { MatSelectChange } from '@angular/material/select';
import { LayoutService } from 'app/shared/services/layout.service';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss']
})
export class ListComponent implements OnInit {

  @ViewChild(MatSort) listTypeSort: MatSort
  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild("matItemSort") matItemSort: MatSort;
  @ViewChild("matItemPaginator") matItemPaginator: MatPaginator;
  public displayTypeColumns = ['select','Id', 'Text','IsValid'];
  public displayColumns = ['select', 'Key', 'Text','Description'];
  public listTypeDS: MatTableDataSource<IListType>;
  public listDS: MatTableDataSource<IListItem>;
  public listItems: Array<IListItem>;
  public selectionTypeRows = new SelectionModel<IListType>(false, []);
  public selectionRows = new SelectionModel<IListItem>(false, []);
  public selectedListType:number;
  constructor(private listService: ListService,
    private alertService: AlertService,
    public dialog: MatDialog,
     public layoutService :LayoutService ,
    private router: Router) { }

    async ngOnInit() {

      try {
  
        const listTypes: Array<IListType> = await this.listService.getTypeList();
  
        this.listTypeDS = new MatTableDataSource(listTypes);

        this.selectedListType = _.first(this.listTypeDS.data)?.Id;
  
        this.listTypeDS.sort = this.listTypeSort;
  
        this.listTypeDS.paginator = this.paginator;

        this.listItems = await this.listService.getItemList();
  
        this.listDS = new MatTableDataSource(this.listItems.filter(x=>x.ListTypeId == this.selectedListType));
  
        this.listDS.sort = this.matItemSort;
  
        this.listDS.paginator = this.matItemPaginator;

  
      } catch (e) {
        this.alertService.error(e);
      }
    }

    async onAddListType() {

      try {

        const dialogRef = this.dialog.open(DialogListtypeComponent, {
          disableClose: true,
          width: this.layoutService.IsXLarge ? '20%' : '40%',
          height: this.layoutService.IsXLarge ? '50%' : '60%',
          data: {
            object: < IListType > {
              IsValid:true
            }
          }
        });
  
        dialogRef.afterClosed().subscribe(async (result: IListItem) => {
          try {
  
            if (result instanceof Object) {

              await this.listService.createType(result);

              await this.onLoadTypeData();
  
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

    async onUpdateListType() {

      if (this.selectionTypeRows.selected.length === 0) {
        this.alertService.alert(AlertType.Warning, {
          ClientMessage: DialogMessage.RowMustSelected
        });
        return false;
      }

      try {

        const dialogRef = this.dialog.open(DialogListtypeComponent, {
          disableClose: true,
          width: this.layoutService.IsXLarge ? '20%' : '40%',
          height: this.layoutService.IsXLarge ? '50%' : '60%',
          data: {
            object: < IListType > this.selectionTypeRows.selected[0]
          }
        });
  
        dialogRef.afterClosed().subscribe(async (result: IListItem) => {
          try {
  
            if (result instanceof Object) {

              await this.listService.updateType(result);

              await this.onLoadTypeData();
  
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

    async onDeleteListType() {

      try {
        if (this.selectionTypeRows.selected.length === 0) {
          this.alertService.alert(AlertType.Warning, {
            ClientMessage: DialogMessage.RowMustSelected
          });
          return false;
        }
  
        if (confirm(DialogMessage.ConfirmQuestion)) {
  
           await this.listService.deleteType(_.first(this.selectionTypeRows.selected).Id);
  
           await this.onLoadTypeData();
  
           this.selectionTypeRows.selected.length = 0;
        }
  
      } catch (error) {
        console.log(error);
      }
    }

    async onLoadTypeData() {

      const listTypes: Array<IListType> = await this.listService.getTypeList();
  
        this.listTypeDS = new MatTableDataSource(listTypes);
  
        this.listTypeDS.sort = this.listTypeSort;
  
        this.listTypeDS.paginator = this.paginator;

        this.listService.resetList();
    }

    async onLoadListItemData() {

      this.listItems = await this.listService.getItemList();
  
      this.listDS = new MatTableDataSource(this.listItems.filter(x=>x.ListTypeId == this.selectedListType));

      this.listDS.sort = this.matItemSort;
  
        this.listDS.paginator = this.paginator;

        this.listService.resetList();
    }

    onSelectedType($event:MatSelectChange){
      
      this.listDS = new MatTableDataSource(this.listItems.filter(x=>x.ListTypeId == this.selectedListType)); 

      this.listDS.sort = this.matItemSort;
  
      this.listDS.paginator = this.paginator;
    }

    async onAddListItem() {

      let nextValue:number = this.selectedListType + 1;

      if(this.listDS.data.length > 0){
        nextValue = Math.max(...this.listDS.data.map(x=>x.Key)) + 1;
      }
      

      try {
  
        const dialogRef = this.dialog.open(DialogListitemComponent, {
          disableClose: true,
            width: this.layoutService.IsXLarge ? '30%' : '50%',
          height: this.layoutService.IsXLarge ? '60%' : '70%',
          data: {
            object: < IListItem > {
              IsValid:true,
              ListTypeId:this.selectedListType,
              Key:nextValue
            }
          }
        });
  
        dialogRef.afterClosed().subscribe(async (result: IListItem) => {
          try {
  
            if (result instanceof Object) {

              await this.listService.createItem(result);

              await this.onLoadListItemData();
  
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

    async onUpdateListItem() {

      if (this.selectionRows.selected.length === 0) {
        this.alertService.alert(AlertType.Warning, {
          ClientMessage: DialogMessage.RowMustSelected
        });
        return false;
      }

      try {
  
        const dialogRef = this.dialog.open(DialogListitemComponent, {
          disableClose: true,
            width: this.layoutService.IsXLarge ? '30%' : '50%',
          height: this.layoutService.IsXLarge ? '60%' : '70%',
          data: {
            object: < IListItem > this.selectionRows.selected[0]
          }
        });
  
        dialogRef.afterClosed().subscribe(async (result: IListItem) => {
          try {
  
            if (result instanceof Object) {

              await this.listService.updateItem(result);

              await this.onLoadListItemData();
  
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

    async onDeleteListitem() {
      try {
        if (this.selectionRows.selected.length === 0) {
          this.alertService.alert(AlertType.Warning, {
            ClientMessage: DialogMessage.RowMustSelected
          });
          return false;
        }
  
        if (confirm(DialogMessage.ConfirmQuestion)) {
  
          await this.listService.deleteItem(_.first(this.selectionRows.selected).Key);
  
           await this.onLoadListItemData();
  
           this.selectionRows.selected.length = 0;
        }
  
      } catch (error) {
  
      }
    }

}
