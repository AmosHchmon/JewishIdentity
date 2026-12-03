import { IMember } from './../../screens/model/member';
import { Inject, Injectable, Input } from '@angular/core';
import { LOCAL_STORAGE, WebStorageService, SESSION_STORAGE } from 'ngx-webstorage-service';
import { enmMemberType } from '../enums/list-type.enum';

@Injectable({
  providedIn: 'root'
})
export class AppContextService {

  get SupplierConnectionId(): string {
    return this.session.get("supplierConnectionId");
  }
  set SupplierConnectionId(val: string) {
    this.session.set("supplierConnectionId", val);
  }

  get Member(): IMember {
    return this.session.get("member");
  }
  set Member(val: IMember) {
    this.session.set("member", val);
  }

   get IsInspector(): boolean {
    return this.Member.MemberTypeId == enmMemberType.Inspector;
  }

   get IsMobile(): boolean {
    return this.session.get("isMobile");
  }
  set IsMobile(val: boolean) {
    this.session.set("isMobile", val);
  }

  constructor(
    @Inject(LOCAL_STORAGE) private storage: WebStorageService,
    @Inject(SESSION_STORAGE) private session: WebStorageService
  ) {}
}
