import { IConnectionPeakEvent } from './../model/connection-peak-event';
import { IConnectionActivity } from './../model/connection-activity';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BaseService } from 'app/core/abstract/base-service';
import { ConfigurationService } from 'app/core/services/configuration.service';
import { ISupplierConnection } from '../model/supplier-conection';
import { IConnectionActivityCondition } from '../model/connection-activity-condition';
import { ISupplierActivitiesAggregate } from '../model/supplier-activities-aggregate';
import { IReportedActivity } from 'app/views/suppliers/model/IReportedActivity';
import { IActivityStock } from 'app/views/suppliers/model/ActivityStock';

@Injectable({
  providedIn: 'root'
})
export class SupplierConnectionService extends BaseService {

  constructor(private http: HttpClient, private configService: ConfigurationService) {
    super("SupplierConnectionService");
   }

   getSupplierConnection(id: string): Promise<ISupplierConnection> {

    return this.http.get(this.configService.getApiUrl.call(this) + "/" + id).toPromise<any>();

  }

   getSupplierConnections(): Promise < Array < ISupplierConnection >> {

    return this.http.get(this.configService.getApiUrl.call(this)).toPromise < any > ();

  }

  updateSupplierConnection(obj: ISupplierConnection): Promise < ISupplierConnection > {

    return this.http.put(this.configService.getApiUrl.call(this), obj).toPromise < any > ();

  }

  createSupplierConnection(obj: ISupplierConnection): Promise < ISupplierConnection > {

    return this.http.post(this.configService.getApiUrl.call(this), obj).toPromise < any > ();

  }

  GetTotalReportedActvities(connectionId:string,start:Date,end:Date): Promise<Array<ISupplierActivitiesAggregate>> {

    const params = {
      SupplierConnectionId:connectionId,
      StartDate:start,
      EndDate:end
    };
    
    return this.http.put(this.configService.getApiUrl.call(this) + '/reported-aggregate',params).toPromise<any>()

  }


  GetConfirmPendingActvities(connectionId:string,start:Date,end:Date): Promise<Array<ISupplierActivitiesAggregate>> {

    const params = {
      SupplierConnectionId:connectionId,
      StartDate:start,
      EndDate:end
    };
    
    return this.http.put(this.configService.getApiUrl.call(this) + '/activities/pending-confirm',params).toPromise<any>()

  }

  GetWorkplanActivities(connectionId:string,start:Date,end:Date,status:number,type:number): Promise<Array<ISupplierActivitiesAggregate>> {

    const params = {
      SupplierConnectionId:connectionId,
      StartDate:start,
      EndDate: end,
      Status: status,
      Type:type
    };
    
    return this.http.put(this.configService.getApiUrl.call(this) + '/activities/workplan',params).toPromise<any>()

  }

  GetPaymentConfirmActvities(connectionId:string,connectionActivityId:string,start:Date,end:Date): Promise<Array<ISupplierActivitiesAggregate>> {

    const params = {
      SupplierConnectionId:connectionId,
      ConnectionActivityId:connectionActivityId,
      StartDate:start,
      EndDate:end
    };
    
    return this.http.put(this.configService.getApiUrl.call(this) + '/activities/payment-confirm',params).toPromise<any>()

  }

  UpdateReportedActivity(obj: IReportedActivity): Promise < IReportedActivity > {

    return this.http.put(this.configService.getApiUrl.call(this) + "/activities/reported/change-status", obj).toPromise < any > ();

  }

  UpdateReportedActivityList(items: Array<IReportedActivity>): Promise < IReportedActivity > {

    return this.http.put(this.configService.getApiUrl.call(this) + "/activities/reported/change-status-list", items).toPromise < any > ();

  }

  //#region [activities && events]
  getConnectionActivities(id: string): Promise<Array<IConnectionActivity>> {

    return this.http.get(this.configService.getApiUrl.call(this) + "/activities/" + id).toPromise<any>();

  }

  updateActivityItem(obj: IConnectionActivity): Promise < IConnectionActivity > {

    return this.http.put(this.configService.getApiUrl.call(this) + "/activities", obj).toPromise < any > ();

  }

  createActivityItem(obj: IConnectionActivity): Promise < IConnectionActivity > {

    return this.http.post(this.configService.getApiUrl.call(this) + "/activities", obj).toPromise < any > ();

  }

  deleteActivityItem(id: number): Promise < any > {

    return this.http.delete(this.configService.getApiUrl.call(this) + "/activities" + '/' + id).toPromise();

  }

  getConnectionEvents(id: string): Promise<Array<IConnectionPeakEvent>> {

    return this.http.get(this.configService.getApiUrl.call(this) + "/events/" + id).toPromise<any>();

  }

  updateEventItem(obj: IConnectionPeakEvent): Promise < IConnectionPeakEvent > {

    return this.http.put(this.configService.getApiUrl.call(this) + "/events", obj).toPromise < any > ();

  }

  createEventItem(obj: IConnectionPeakEvent): Promise < IConnectionPeakEvent > {

    return this.http.post(this.configService.getApiUrl.call(this) + "/events", obj).toPromise < any > ();

  }

  deleteEventItem(id: number): Promise < any > {

    return this.http.delete(this.configService.getApiUrl.call(this) + "/events" + '/' + id).toPromise();

  }
  //#endregion

  //#region [conditions]

  getConnectionConditionsActivities(id: number): Promise<Array<IConnectionActivityCondition>> {

    return this.http.get(this.configService.getApiUrl.call(this) + "/activity/conditions/" + id).toPromise<any>();

  }

  updateConditionActivity(obj: IConnectionActivityCondition): Promise < IConnectionActivityCondition > {

    return this.http.put(this.configService.getApiUrl.call(this) + "/activity/condition", obj).toPromise < any > ();

  }

  createConditionActivity(obj: IConnectionActivityCondition): Promise < IConnectionActivityCondition > {

    return this.http.post(this.configService.getApiUrl.call(this) + "/activity/condition", obj).toPromise < any > ();

  }

  deleteConditionActivity(id: number): Promise < any > {

    return this.http.delete(this.configService.getApiUrl.call(this) + "/activity/condition" + '/' + id).toPromise();
    

  }

  //#endregion

  //#region [stocks]
  getSupplierStocks(connectioId:string): Promise<Array<IActivityStock>> {

    return this.http.get(this.configService.getApiUrl.call(this) + '/stocks/' + connectioId).toPromise<any>()

  }

  getStockDetails(stockId:string): Promise<IActivityStock> {

    return this.http.get(this.configService.getApiUrl.call(this) + '/stock/details/' + stockId).toPromise<any>()

  }

  getStockPendingActivities(stockId:string): Promise<Array<ISupplierActivitiesAggregate>> {

    return this.http.get(this.configService.getApiUrl.call(this) + '/stock/pending-confirm/' + stockId).toPromise<any>()

  }

  getStockPaymentActivities(stockId:string,connectionActivityId:number): Promise<Array<ISupplierActivitiesAggregate>> {

    return this.http.get(this.configService.getApiUrl.call(this) + '/stock/payment-confirm/' + stockId + '/' + connectionActivityId).toPromise<any>()

  }

  updateStatusStock(obj: IActivityStock): Promise < IActivityStock > {

    return this.http.put(this.configService.getApiUrl.call(this) + '/stock/status', obj).toPromise < any > ();

  }

  toggleActivityStock(obj: IReportedActivity): Promise < IReportedActivity > {

    return this.http.put(this.configService.getApiUrl.call(this) + "/activities/activitystock/deatach", obj).toPromise < any > ();

  }

  //endregion
  
}
