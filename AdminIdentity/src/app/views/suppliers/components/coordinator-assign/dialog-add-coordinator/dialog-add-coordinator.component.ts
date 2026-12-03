import { BaseForm } from 'app/core/abstract/base-form';
import {
  Component,
  Inject,
  OnInit
} from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import {
  AlertService
} from 'app/core/services/alert.service';
import { IDialogModel } from 'app/shared/models/dialog.model';
import { ICoordinator } from 'app/views/suppliers/model/ICoordinator';
import {
  ProjectManagerService
} from 'app/views/suppliers/services/project-manager.service';
import { InviteMember } from 'app/shared/models/InviteMember';
import { th } from 'date-fns/locale';
import { AlertType } from 'app/core/enums/alert.enum';
import { DialogMessage } from 'app/core/static/messages';

@Component({
  selector: 'app-dialog-add-coordinator',
  templateUrl: './dialog-add-coordinator.component.html',
  styleUrls: ['./dialog-add-coordinator.component.scss']
})
export class DialogAddCoordinatorComponent extends BaseForm implements OnInit  {

  public member:InviteMember = {};
  public Coordinators:Array<ICoordinator>;
  constructor(private projectManagerService: ProjectManagerService, 
    private alertService: AlertService,
    public dialogRef: MatDialogRef<DialogAddCoordinatorComponent>,
    @Inject(MAT_DIALOG_DATA) public data:IDialogModel<string>) {
      super();
  }

  async ngOnInit() {

    try {

      this.Coordinators = await this.projectManagerService.getAllManagerCoordinators(this.data.object)

    } catch (error) {
      this.alertService.error(error);
    }

  }

  async onInviteCoordinator(){

    try {

      this.member.SupplierConnectionId = this.data.object;

      await this.projectManagerService.inviteCoordinator(this.member);

      this.dialogRef.close(true);

    } catch (error) {
      this.alertService.error(error);
    }

  }

  onSelectedCoordinator($event){

      this.member.SupplierConnectionId = this.data.object;

      this.member.Id = $event.value;

  }

  async onAttachCoordinator(){

    try {

      if(!this.member.Id){
        this.alertService.alert(AlertType.Warning, {
          ClientMessage: DialogMessage.ListItemMustSelected,
        });
        return false;
      }
     
      
      await this.projectManagerService.attachCoordinator(this.member);

      this.dialogRef.close(true);

    } catch (error) {
      this.alertService.error(error);
    }
  }

}