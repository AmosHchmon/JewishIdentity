import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AppContextService } from './shared/services/app-context.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'IdentityApp';

  constructor(public router: Router,private appCtx:AppContextService,breakpointObserver: BreakpointObserver){
breakpointObserver
      .observe([
        Breakpoints.XSmall,
      ])
      .subscribe(result => {
        this.appCtx.IsMobile = result.matches;
      });
  }
  ngOnInit(): void {
  }


}
