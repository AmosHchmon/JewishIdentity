import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BaseService } from 'app/core/abstract/base-service';
import { ConfigurationService } from 'app/core/services/configuration.service';
import { IMember } from '../model/member';

@Injectable({
  providedIn: 'root'
})
export class MemberService extends BaseService {

  constructor(private http: HttpClient, private configService: ConfigurationService) {
    super("MemberService");
  }

  updateItem(obj: IMember): Promise < IMember > {

    return this.http.put(this.configService.getApiUrl.call(this), obj).toPromise < any > ();

  }

  createItem(obj: IMember): Promise < IMember > {

    return this.http.post(this.configService.getApiUrl.call(this), obj).toPromise < any > ();

  }

  deleteItem(id: number): Promise < any > {

    return this.http.delete(this.configService.getApiUrl.call(this) + '/' + id).toPromise();

  }

  getMemberList(): Promise < Array < IMember >> {

    return this.http.get(this.configService.getApiUrl.call(this)).toPromise < any > ();

  }

}
