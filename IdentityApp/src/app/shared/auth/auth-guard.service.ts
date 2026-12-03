import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot } from '@angular/router';
import { AuthContextService } from './auth-context.service';

@Injectable({providedIn: 'root'})
export class AuthGuard implements CanActivate {
  constructor(private router: Router, private authCtx:AuthContextService) { }

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    if (this.authCtx.isLoggedIn()) {
      return true;
    } else {
      this.router.navigate(["/account/login"], {
        queryParams: {
          return: state.url
        }
      });
      return false;
    }
  }

  canActivateChild(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) : boolean{
    if (this.authCtx.isLoggedIn()) {
      return true;
    } else {
      this.router.navigate(["/account/login"], {
        queryParams: {
          return: state.url
        }
      });
      return false;
    }
  }
}
