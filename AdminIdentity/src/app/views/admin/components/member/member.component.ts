import { SelectionModel } from '@angular/cdk/collections';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { AlertType } from 'app/core/enums/alert.enum';
import { AlertService } from 'app/core/services/alert.service';
import { DialogMessage } from 'app/core/static/messages';
import { IMember } from '../../model/member';
import { MemberService } from '../../services/member.service';
import { DialogMemberComponent } from './dialog-member/dialog-member.component';
import * as _ from 'lodash';
import { ListService } from 'app/shared/services/data-service/list.service';
import { LayoutService } from 'app/shared/services/layout.service';

@Component({
  selector: 'app-member',
  templateUrl: './member.component.html',
  styleUrls: ['./member.component.scss']
})
export class MemberComponent implements OnInit {
  public selectedView:string = "list";
  @ViewChild(MatSort) matSort: MatSort
  @ViewChild(MatPaginator) paginator: MatPaginator;
  public displayColumns = ['select', 'UserName','FullName','MemberTypeDescription','Mail'];
  public memberDS: MatTableDataSource<IMember>;
  public memberList: Array<IMember>;
  public selectionRows = new SelectionModel<IMember>(false, []);
  constructor(private memberService: MemberService,
    private alertService: AlertService,
    private listService: ListService,
    public layoutService :LayoutService ,
    public dialog: MatDialog) { }

  async ngOnInit() {

    try {

      this.memberList = await this.memberService.getMemberList();

      this.memberDS = new MatTableDataSource(this.memberList);

      this.memberDS.sort = this.matSort;

      this.memberDS.paginator = this.paginator;

    } catch (e) {
      this.alertService.error(e);
    }
  }

  async onAddMember() {

    try {

      const dialogRef = this.dialog.open(DialogMemberComponent, {
        disableClose: true,
       width: this.layoutService.IsXLarge ? '30%' : '50%',
        height: this.layoutService.IsXLarge ? '60%' : '80%',
        data: {
          object: < IMember > {
            IsActive : true
          }
        }
      });

      dialogRef.afterClosed().subscribe(async (result: IMember) => {
        try {

          if (result instanceof Object) {

            await this.memberService.createItem(result);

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

  async onUpdateMember() {

    try {

      if (this.selectionRows.selected.length === 0) {
        this.alertService.alert(AlertType.Warning, {
          ClientMessage: DialogMessage.RowMustSelected
        });
        return false;
      }

      const dialogRef = this.dialog.open(DialogMemberComponent, {
        disableClose: true,
       width: this.layoutService.IsXLarge ? '30%' : '50%',
        height: this.layoutService.IsXLarge ? '60%' : '80%',
        data: {
          object: Object.assign({}, _.first(this.selectionRows.selected))
        }
      });

      dialogRef.afterClosed().subscribe(async (result: IMember) => {
        try {

          if (result instanceof Object) {

            await this.memberService.updateItem(result);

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

  async onDeleteMember() {

    try {
      if (this.selectionRows.selected.length === 0) {
        this.alertService.alert(AlertType.Warning, {
          ClientMessage: DialogMessage.RowMustSelected
        });
        return false;
      }

      if (confirm(DialogMessage.ConfirmQuestion)) {

         await this.memberService.deleteItem(_.first(this.selectionRows.selected).Id);

         await this.onLoadData();

         this.selectionRows.selected.length = 0;
      }

    } catch (error) {
      console.log(error);
    }
  }

  async onLoadData() {

      this.memberList = await this.memberService.getMemberList();

      this.memberDS = new MatTableDataSource(this.memberList);

      this.memberDS.sort = this.matSort;

      this.memberDS.paginator = this.paginator;

      this.listService.resetList();
      
  }

  applyFilter(filterValue: string) {

    filterValue = filterValue.trim(); // Remove whitespace

    filterValue = filterValue.toLowerCase(); // MatTableDataSource defaults to lowercase matches

    this.memberDS.filter = filterValue;

    this.memberDS.paginator = this.paginator;

    this.memberDS.sort = this.matSort;
  }


}
