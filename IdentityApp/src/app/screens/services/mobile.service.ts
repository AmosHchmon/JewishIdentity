import { HttpClient } from '@angular/common/http';
import {
  Injectable
} from '@angular/core';
import {
  BaseService
} from 'src/app/core/abstract/base-service';
import { ConfigurationService } from 'src/app/core/services/configuration.service';
import { IConnectionActivity } from '../model/connection-activity';
import { IReportedActivity } from '../model/reported-activity';
import { ISupplierConnection } from '../model/supplier-conection';

@Injectable({
  providedIn: 'root'
})
export class MobileService extends BaseService {

  constructor(private http: HttpClient,private configService: ConfigurationService) {
    super("MobileService");
  }

  updateActivityItem(obj: IReportedActivity): Promise < IReportedActivity > {

    return this.http.put(this.configService.getApiUrl.call(this) + "/activities", obj).toPromise < any > ();

  }

  doneActivityItem(obj: IReportedActivity): Promise < IReportedActivity > {

    return this.http.put(this.configService.getApiUrl.call(this) + "/activities/done", obj).toPromise < any > ();

  }

  verifyActivityItem(obj: IReportedActivity): Promise < IReportedActivity > {

    return this.http.put(this.configService.getApiUrl.call(this) + "/activities/verify", obj).toPromise < any > ();

  }

  createActivityItem(obj: IReportedActivity): Promise < IReportedActivity > {

    return this.http.post(this.configService.getApiUrl.call(this) + "/activities", obj).toPromise < any > ();

  }

  getActivityItem(id:string): Promise<any> {

    // return fetch(this.configService.getApiUrl.call(this) + "/projects-list").then((res)=> res.json());
    return this.http.get<IReportedActivity>(this.configService.getApiUrl.call(this) + "/" + id).toPromise();

}

  getSupplierConnection(): Promise<any> {

  return this.http.get<Array<ISupplierConnection>>(this.configService.getApiUrl.call(this) + "/projects/list").toPromise();

}

  getReportedActivities(id:string): Promise<Array<IReportedActivity>> {

    return this.http.get<Array<IReportedActivity>>(this.configService.getApiUrl.call(this) + "/activities/reported/" + id).toPromise();

  }

   getActivitiesList(id:string): Promise<Array<IConnectionActivity>> {

    return this.http.get<Array<IConnectionActivity>>(this.configService.getApiUrl.call(this) + "/activities/list/" + id).toPromise();

  }


}
