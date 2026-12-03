import { IMember } from './../../views/admin/model/member';
import { Injectable, Input, Inject } from "@angular/core";
import { JwtHelperService } from "@auth0/angular-jwt";
import {
  LOCAL_STORAGE,
  WebStorageService,
  SESSION_STORAGE,
} from "ngx-webstorage-service";

const jwtHelper = new JwtHelperService();
@Injectable({
  providedIn: "root",
})
export class AuthContextService {
  // #region [properties]

 @Input() get Token(): string {
    return this.session.get("admin-token");
  }
  set Token(val: string) {
    this.session.set("admin-token", val);
  }

  @Input() get Member(): IMember {
    return this.session.get("member");
  }
  set Member(val: IMember) {
    this.session.set("member", val);
  }


  @Input() get DecodeToken(): string {
    return jwtHelper.decodeToken(this.session.get("admin-token"));
  }



  constructor(
    @Inject(LOCAL_STORAGE) private storage: WebStorageService,
    @Inject(SESSION_STORAGE) private session: WebStorageService,
  ) {}

  
  isLoggedIn(): Boolean {
    return !!this.Token;
  }
}
