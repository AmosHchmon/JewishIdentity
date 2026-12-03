import { Inject, Injectable, Input } from '@angular/core';
import { LOCAL_STORAGE, WebStorageService, SESSION_STORAGE } from 'ngx-webstorage-service';

@Injectable({
  providedIn: 'root'
})
export class AuthContextService {

  @Input() get Token(): string {
    return this.session.get("app-token");
  }
  set Token(val: string) {
    this.session.set("app-token", val);
  }

  constructor(
    @Inject(LOCAL_STORAGE) private storage: WebStorageService,
    @Inject(SESSION_STORAGE) private session: WebStorageService
  ) {}


  isLoggedIn(): Boolean {
    return !!this.Token;
  }
}
