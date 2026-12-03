import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot } from '@angular/router';
import { enmMemberType } from 'app/core/enums/list-type.enum';
import { AuthContextService } from 'app/core/services/auth-context.service';

@Injectable({providedIn: 'root'})
export class RedirectGuard implements CanActivate {
    constructor(public router: Router,private authCtx:AuthContextService) { }

    canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
        if (!this.authCtx.isLoggedIn()) {
             this.router.navigate(["/sessions/login"], {
                queryParams: {
                return: state.url
                }
            });
            this.router.navigate(['sessions/login']);
            return false;

        } else {
             //var qp = this.queryParamsToObject(this.router.routerState.snapshot.root.queryParams['return']);
            //  var url = this.router.routerState.snapshot.root.queryParams['return'].split('?')[0];
            // if(this.router.routerState.snapshot.root.queryParams['return']){
            //     this.router.navigate([url]);
            // }else{

                const claims = this.authCtx.DecodeToken;

                switch (parseInt(claims['RoleId'])) { 
                   case enmMemberType.SystemManager:
                       this.router.navigate(['admin']);
                       break;
                   case enmMemberType.Administration:
                       this.router.navigate(['plan']);
                       break;
                   case enmMemberType.ProjectManager:
                       this.router.navigate(['supplier']);
                       break;
                   case enmMemberType.Accountant:
                       this.router.navigate(['financial']);
                       break;
   
                // }
            }

            
            return true;

        }

       
        
    }

    extractQueryParamsToJson(url) {
        // Create a URL object
        const urlObj = new URL(url);
    
        // Get the search parameters
        const params = new URLSearchParams(urlObj.search);
    
        // Convert the parameters to an object
        const queryParams = {};
        params.forEach((value, key) => {
            if (queryParams[key]) {
                // If the key already exists, convert the value to an array (if not already)
                queryParams[key] = Array.isArray(queryParams[key]) ? queryParams[key] : [queryParams[key]];
                queryParams[key].push(value);
            } else {
                // Otherwise, just assign the value
                queryParams[key] = value;
            }
        });
    
        // Convert the object to a JSON string
        return queryParams;
    }

     queryParamsToObject(queryString:string) {
        if(queryString != null || queryString.split('?').length > 1){
            const pairs = queryString.split('?')[1].split('&');
            let result = {};
            pairs.forEach((el) => {
            let prop = el.split('=')[0];
            result[prop] = el.split('=')[1];
            });
            return result;

        }

        return {};
      }
      
}
