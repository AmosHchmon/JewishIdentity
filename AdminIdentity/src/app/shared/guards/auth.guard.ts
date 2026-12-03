import { Injectable } from "@angular/core";
import {
  CanActivate,
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
  Router,
  CanActivateChild,
} from "@angular/router";
import { AuthContextService } from "app/core/services/auth-context.service";
import { JwtAuthService } from "../services/auth/jwt-auth.service";

@Injectable()
export class AuthGuard implements CanActivate,CanActivateChild {

  constructor(private router: Router, private jwtAuth: JwtAuthService,private authCtx:AuthContextService,) {}

  canActivate(route: ActivatedRouteSnapshot, 
    state: RouterStateSnapshot) {
    if (this.authCtx.isLoggedIn()) {
      return true;
    } else {
      this.router.navigate(["/session/login"], {
        queryParams: {
          return: state.url
        }
      });
      return false;
    }
  }



  canActivateChild(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {

    if (this.authCtx.isLoggedIn()) {
      return true;
    } else {
      this.router.navigate(["/session/login"], {
        queryParams: {
          return: state.url
        }
      });
      return false;
    }

  }
}
