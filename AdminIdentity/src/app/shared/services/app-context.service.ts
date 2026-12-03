import { Inject, Injectable, Input } from '@angular/core';
import { LOCAL_STORAGE, WebStorageService, SESSION_STORAGE } from 'ngx-webstorage-service';

@Injectable({
  providedIn: 'root'
})
export class AppContextService {

  @Input() get SupplierConnectionId(): string {
    return this.session.get("supplier-connection-id");
  }
  set SupplierConnectionId(val: string) {
    this.session.set("supplier-connection-id", val);
  }

  @Input() get StockId(): string {
    return this.session.get("stock-id");
  }
  set StockId(val: string) {
    this.session.set("stock-id", val);
  }

  @Input() get CoordinatorId(): string {
    return this.session.get("coordinator-id");
  }
  set CoordinatorId(val: string) {
    this.session.set("coordinator-id", val);
  }

  @Input() get FilterStartDate(): Date {
    return this.session.get("filter-start-date");
  }
  set FilterStartDate(val: Date) {
    this.session.set("filter-start-date", val);
  }

  @Input() get FilterEndDate(): Date {
    return this.session.get("filter-end-date");
  }
  set FilterEndDate(val: Date) {
    this.session.set("filter-end-date", val);
  }

  constructor( @Inject(LOCAL_STORAGE) private storage: WebStorageService,
    @Inject(SESSION_STORAGE) private session: WebStorageService) { }
}
