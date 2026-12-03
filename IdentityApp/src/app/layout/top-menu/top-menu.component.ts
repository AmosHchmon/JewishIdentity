import { trigger, state, style, transition, animate } from '@angular/animations';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AccountService } from 'src/app/shared/auth/account.service';
import { AuthContextService } from 'src/app/shared/auth/auth-context.service';
import { AppContextService } from 'src/app/shared/services/app-context.service';

@Component({
  selector: 'app-top-menu',
  templateUrl: './top-menu.component.html',
  styleUrls: ['./top-menu.component.scss'],
  animations: [
    trigger('fadeSlideInOut', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateX(50px)' }),
        style({ opacity: 0, transform: 'translateY(50px)' }),
        animate('500ms', style({ opacity: 1, transform: 'translateX(0)' })),
        animate('500ms', style({ opacity: 1, transform: 'translateY(0)' })),
      ]),
      transition(':leave', [
        animate('500ms', style({ opacity: 0, transform: 'translateX(50px)' })),
        animate('500ms', style({ opacity: 0, transform: 'translateY(50px)' })),
      ]),
    ]),
  ]
})
export class TopMenuComponent implements OnInit {
  public isMenuOpened:boolean = false;
  constructor(public authCtx:AuthContextService,
              public appCtx:AppContextService,
              public router:Router) { }

  ngOnInit() {
  }

  signOut() {
    this.authCtx.Token = null;
    this.appCtx.SupplierConnectionId = null;
    this.router.navigate(["account/login"]);
  }

}
