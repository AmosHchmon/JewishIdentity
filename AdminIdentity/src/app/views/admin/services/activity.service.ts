import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BaseService } from 'app/core/abstract/base-service';
import { ConfigurationService } from 'app/core/services/configuration.service';
import { IActivity } from 'app/views/admin/model/activity';

@Injectable({
  providedIn: 'root'
})
export class ActivityService extends BaseService {

  constructor(private http: HttpClient, private configService: ConfigurationService) {
    super("ActivityService");
  }

  updateItem(obj: IActivity): Promise < IActivity > {

    return this.http.put(this.configService.getApiUrl.call(this), obj).toPromise < any > ();

  }

  createItem(obj: IActivity): Promise < IActivity > {

    return this.http.post(this.configService.getApiUrl.call(this), obj).toPromise < any > ();

  }

  deleteItem(id: number): Promise < any > {

    return this.http.delete(this.configService.getApiUrl.call(this) + '/' + id).toPromise();

  }

  getActivities(): Promise < Array < IActivity >> {

    return this.http.get(this.configService.getApiUrl.call(this)).toPromise < any > ();

  }
}
