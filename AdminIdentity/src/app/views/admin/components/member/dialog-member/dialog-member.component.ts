import { MemberService } from './../../../services/member.service';
import { IMember } from './../../../model/member';
import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { BaseForm } from 'app/core/abstract/base-form';
import { AlertService } from 'app/core/services/alert.service';
import { IDialogModel } from 'app/shared/models/dialog.model';
import { enmListType } from 'app/core/enums/list-type.enum';
import { IListItem } from 'app/shared/models/list-item';
import { ListService } from 'app/shared/services/data-service/list.service';

@Component({
  selector: 'app-dialog-member',
  templateUrl: './dialog-member.component.html',
  styleUrls: ['./dialog-member.component.scss']
})
export class DialogMemberComponent extends BaseForm implements OnInit {

public memberTypes :Array<IListItem> = [];


  constructor(@Inject(MAT_DIALOG_DATA) public data:IDialogModel<IMember>,
    public dialogRef: MatDialogRef<DialogMemberComponent>,
    public memberService: MemberService,
  public listService: ListService,
     public alertService: AlertService) {
      super()
   }

  async ngOnInit() {

    try {

      this.memberTypes = await this.listService.GetListByType(enmListType.MemberType);
      
    } catch (error) {
      this.alertService.error(error);
    }


  }

  async onItemSave(){

    try {
     this.dialogRef.close(this.data.object);
    } catch (error) {
      this.alertService.error(error);
    }

  }

}