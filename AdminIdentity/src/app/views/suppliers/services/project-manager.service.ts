import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BaseService } from 'app/core/abstract/base-service';
import { ConfigurationService } from 'app/core/services/configuration.service';
import { InviteMember } from 'app/shared/models/InviteMember';
import { ISupplierActivitiesAggregate } from 'app/views/planning/model/supplier-activities-aggregate';
import { ISupplierConnection } from 'app/views/planning/model/supplier-conection';
import { IActivityStock } from '../model/ActivityStock';
import { ICoordinator } from '../model/ICoordinator';
import { IDoneActivityAggregate } from '../model/IDoneActivityAggregate';
import { IReportedActivity } from '../model/IReportedActivity';
import { IReportedAggregate } from '../model/IReportedAggregate';
import { AuthContextService } from 'app/core/services/auth-context.service';
import { IFileResult } from 'app/shared/file-upload/model/file-result.model';
@Injectable({
  providedIn: 'root'
})
export class ProjectManagerService extends BaseService {

  constructor(private http: HttpClient, public authCtx: AuthContextService,private configService: ConfigurationService) {
    super("ProjectManagerService");
  }

  getProjects(): Promise < Array < ISupplierConnection >> {

    return this.http.get(this.configService.getApiUrl.call(this)).toPromise < any > ();

  }

  getProjectCoordinators(connectionId:string): Promise<Array<ICoordinator>> {

    return this.http.get(this.configService.getApiUrl.call(this) + '/coordinators/project/' + connectionId).toPromise<any>()

  }

  getAllManagerCoordinators(connectionId:string): Promise<Array<ICoordinator>> {

    return this.http.get(this.configService.getApiUrl.call(this) + '/coordinators/all/' + connectionId).toPromise<any>()

  }

  inviteCoordinator(obj: InviteMember): Promise<any> {

    return this.http.put(this.configService.getApiUrl.call(this) + '/coordinator/invite', obj).toPromise < any > ();

  }

  attachCoordinator(obj: InviteMember): Promise<any> {

    return this.http.put(this.configService.getApiUrl.call(this) + '/coordinator/attach', obj).toPromise < any > ();

  }

  assignCoordinators(list: Array<string>,connectionActivityId:number): Promise<any> {

    return this.http.put(this.configService.getApiUrl.call(this) + '/coordinator/assign/' + connectionActivityId, list).toPromise < any > ();

  }

  getReportedActivities(connectionId:string): Promise<Array<IReportedActivity>> {

    return this.http.get(this.configService.getApiUrl.call(this) + '/project/activities/' + connectionId).toPromise<any>()

  }

  getCoordinatorDetails(coordinatorId:string): Promise<ICoordinator> {

    return this.http.get(this.configService.getApiUrl.call(this) + '/coordinator/' + coordinatorId).toPromise<any>()

  }

  getCoordinatorReportedActvities(connectionId:string,coordinatorId:string,start:Date,end:Date): Promise<Array<IReportedActivity>> {

    const params = {
      SupplierConnectionId: connectionId,
      CoordinatorId:coordinatorId,
      StartDate:start,
      EndDate:end
    };

    return this.http.put(this.configService.getApiUrl.call(this) + '/project/coordinator/activities',params).toPromise<any>()

  }

  getCoordinatorDoneActvities(connectionId:string,coordinatorId:string,start:Date,end:Date): Promise<Array<IReportedActivity>> {

    const params = {
      SupplierConnectionId: connectionId,
      CoordinatorId:coordinatorId,
      StartDate:start,
      EndDate:end
    };

    return this.http.put(this.configService.getApiUrl.call(this) + '/project/coordinator/activities/done',params).toPromise<any>()

  }

  GetTotalReportedActivities(connectionId:string,start:Date,end:Date): Promise<Array<IReportedAggregate>> {

    const params = {
      SupplierConnectionId:connectionId,
      StartDate:start,
      EndDate:end
    };
    
    return this.http.put(this.configService.getApiUrl.call(this) + '/project/activities/total',params).toPromise<any>()

  }

  GetTotalDoneActivities(connectionId:string,start:Date,end:Date): Promise<Array<IDoneActivityAggregate>> {

    const params = {
      SupplierConnectionId:connectionId,
      StartDate:start,
      EndDate:end
    };
    
    return this.http.put(this.configService.getApiUrl.call(this) + '/project/activities/done',params).toPromise<any>()

  }

  updateActivity(obj: IReportedActivity): Promise < IReportedActivity > {

    return this.http.put(this.configService.getApiUrl.call(this) + "/project/activities", obj).toPromise < any > ();

  }

  toggleActivityStock(obj: IReportedActivity): Promise < IReportedActivity > {

    return this.http.put(this.configService.getApiUrl.call(this) + "/activities/activitystock/attach", obj).toPromise < any > ();

  }

  getActivitiesStock(connectionId:string): Promise<Array<IActivityStock>> {

    return this.http.get(this.configService.getApiUrl.call(this) + '/project/stock/all/' + connectionId).toPromise<any>()

  }

  getStockPendingActivities(stockId:string): Promise<Array<ISupplierActivitiesAggregate>> {

    return this.http.get(this.configService.getApiUrl.call(this) + '/stock/pending-confirm/' + stockId).toPromise<any>()

  }

  getCurrentStock(connectionId:string): Promise<IActivityStock> {

    return this.http.get(this.configService.getApiUrl.call(this) + '/project/stock/current/' + connectionId).toPromise<any>()

  }

   saveActivityStock(obj: IActivityStock,connectionId:string): Promise<any> {

    return this.http.put(this.configService.getApiUrl.call(this) + '/project/stock/' + connectionId, obj).toPromise();

  }

  updateStatusStock(obj: IActivityStock): Promise < IActivityStock > {

    return this.http.put(this.configService.getApiUrl.call(this) + '/project/stock/status', obj).toPromise < any > ();

  }

   downloadActivitiesExcel(): Promise<any> {

    return fetch(this.configService.getApiUrl.call(this) + `/activities/export-excel`, {
      method: 'GET',
      headers : {
        'Content-type': 'application/json',
        'Authorization': `Bearer ${this.authCtx.Token}`,
      },
    });

  }

  uploadExcelActivities(files: FileList,connectionId:string): Promise<Array<IFileResult>> {
  
      var formData = new FormData();
  
      Array.from(files).forEach(f => formData.append('file', f))
  
      return this.http.post(this.configService.getApiUrl.call(this) + '/activities/import-excel/' + connectionId, formData).toPromise<any>();
  
    }

}
