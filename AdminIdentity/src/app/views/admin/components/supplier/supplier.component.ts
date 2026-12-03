import { SelectionModel } from '@angular/cdk/collections';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { AlertType } from 'app/core/enums/alert.enum';
import { AlertService } from 'app/core/services/alert.service';
import { DialogMessage } from 'app/core/static/messages';
import { ISupplier } from '../../model/supplier';
import { SupplierService } from '../../services/supplier.service';
import { DialogSupplierComponent } from './dialog-supplier/dialog-supplier.component';
import * as _ from 'lodash';
import { LayoutService } from 'app/shared/services/layout.service';
import { ListService } from 'app/shared/services/data-service/list.service';

@Component({
  selector: 'app-supplier',
  templateUrl: './supplier.component.html',
  styleUrls: ['./supplier.component.scss']
})
export class SupplierComponent implements OnInit {

  @ViewChild(MatSort) matSort: MatSort
  @ViewChild(MatPaginator) paginator: MatPaginator;
  public displayColumns = ['select', 'Name','Description','SupplierGovId','ClassificationId'];
  public supplierDS: MatTableDataSource<ISupplier>;
  public supplierList: Array<ISupplier>;
  public selectionRows = new SelectionModel<ISupplier>(false, []);
  constructor(private supplierService: SupplierService,
    private alertService: AlertService,
     public layoutService :LayoutService ,
     private listService: ListService,
    public dialog: MatDialog) { }

  async ngOnInit() {

    try {

      this.supplierList = await this.supplierService.getSupplierList();

      this.supplierDS = new MatTableDataSource(this.supplierList);

      this.supplierDS.sort = this.matSort;

      this.supplierDS.paginator = this.paginator;

    } catch (e) {
      this.alertService.error(e);
    }
  }

  async onAddSupplier() {

    try {

      const dialogRef = this.dialog.open(DialogSupplierComponent, {
        disableClose: true,
       width: this.layoutService.IsXLarge ? '30%' : '40%',
        height: this.layoutService.IsXLarge ? '50%' : '70%',
        data: {
          object: < ISupplier > {
          }
        }
      });

      dialogRef.afterClosed().subscribe(async (result: ISupplier) => {
        try {

          if (result instanceof Object) {

            await this.supplierService.createItem(result);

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

  async onUpdateSupplier() {

    try {

      if (this.selectionRows.selected.length === 0) {
        this.alertService.alert(AlertType.Warning, {
          ClientMessage: DialogMessage.RowMustSelected
        });
        return false;
      }

      const dialogRef = this.dialog.open(DialogSupplierComponent, {
        disableClose: true,
       width: this.layoutService.IsXLarge ? '30%' : '40%',
        height: this.layoutService.IsXLarge ? '50%' : '70%',
        data: {
          object: Object.assign({}, _.first(this.selectionRows.selected))
        }
      });

      dialogRef.afterClosed().subscribe(async (result: ISupplier) => {
        try {

          if (result instanceof Object) {

            await this.supplierService.updateItem(result);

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


  async onDeleteSupplier() {

    try {
      if (this.selectionRows.selected.length === 0) {
        this.alertService.alert(AlertType.Warning, {
          ClientMessage: DialogMessage.RowMustSelected
        });
        return false;
      }

      if (confirm(DialogMessage.ConfirmQuestion)) {

         await this.supplierService.deleteItem(_.first(this.selectionRows.selected).Id);

         await this.onLoadData();
      }

    } catch (error) {
      console.log(error);
    }
  }

  async onLoadData() {

      this.supplierList = await this.supplierService.getSupplierList();

      this.supplierDS = new MatTableDataSource(this.supplierList);

      this.supplierDS.sort = this.matSort;

      this.supplierDS.paginator = this.paginator;

       this.selectionRows.selected.length = 0;

       this.listService.resetList();
  }

  applyFilter(filterValue: string) {

    filterValue = filterValue.trim(); // Remove whitespace

    filterValue = filterValue.toLowerCase(); // MatTableDataSource defaults to lowercase matches

    this.supplierDS.filter = filterValue;

    this.supplierDS.paginator = this.paginator;

    this.supplierDS.sort = this.matSort;
  }

}

