import { AccountService } from './../../../shared/auth/account.service';
import { AlertType } from 'src/app/core/enums/alert.enum';
import { Router } from '@angular/router';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { AlertService } from 'src/app/core/services/alert.service';
import { IMenuItem } from 'src/app/shared/model/menu-item';
import { AppContextService } from 'src/app/shared/services/app-context.service';
import { HomeMenuItems } from 'src/app/shared/static/nav-items';
import { ISupplierConnection } from '../../model/supplier-conection';
import { MobileService } from '../../services/mobile.service';
import { DialogMessage } from 'src/app/core/static/messages';

@Component({
  selector: 'app-home-page',
  templateUrl: './home-page.component.html',
  styleUrls: ['./home-page.component.scss']
})
export class HomePageComponent implements OnInit,OnDestroy {

  public cubeItems:Array<IMenuItem> = HomeMenuItems;
  public projects:Array<ISupplierConnection>;
  constructor(private mobileService: MobileService,
    private alertService:AlertService,
    private accountService:AccountService,
    private router:Router,
    public appCtx:AppContextService) { }

  ngOnDestroy(): void {
    document.getElementsByTagName("app-launch-menu").item(0)?.classList.remove('hide');
    document.getElementsByTagName("app-content").item(0)?.classList.remove('hide');
  }

  async ngOnInit() {
    document.getElementsByTagName("app-launch-menu").item(0)?.classList.add('hide');
    document.getElementsByTagName("app-content").item(0)?.classList.add('hide');
    try {
      this.projects =  await this.mobileService.getSupplierConnection();
      this.appCtx.Member = await this.accountService.getProfile();
    } catch (error) {
      console.log(error);
    }
  }

  onSelectedConnection($event:any){

    this.appCtx.SupplierConnectionId = $event.value;

  }

  onRouteCube(path:string){
    if(this.appCtx.SupplierConnectionId){
      this.router.navigate([path]);
    }else{
      this.alertService.alert(AlertType.Warning,{ClientMessage:DialogMessage.ListItemMustSelected})
    }

  }

}

