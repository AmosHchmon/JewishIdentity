import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BaseService } from 'app/core/abstract/base-service';
import { ConfigurationService } from 'app/core/services/configuration.service';
import { IProject } from '../model/project';

@Injectable({
  providedIn: 'root'
})
export class ProjectService  extends BaseService {

  constructor(private http: HttpClient, private configService: ConfigurationService) {
    super("ProjectService");
  }

  updateItem(obj: IProject): Promise < IProject > {

    return this.http.put(this.configService.getApiUrl.call(this), obj).toPromise < any > ();

  }

  createItem(obj: IProject): Promise < IProject > {

    return this.http.post(this.configService.getApiUrl.call(this), obj).toPromise < any > ();

  }

  deleteItem(id: number): Promise < any > {

    return this.http.delete(this.configService.getApiUrl.call(this) + '/' + id).toPromise();

  }

  getProjectList(): Promise < Array < IProject >> {

    return this.http.get(this.configService.getApiUrl.call(this)).toPromise < any > ();

  }

}
