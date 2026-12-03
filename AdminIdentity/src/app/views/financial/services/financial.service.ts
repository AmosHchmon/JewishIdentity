import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BaseService } from 'app/core/abstract/base-service';
import { ConfigurationService } from 'app/core/services/configuration.service';
import { ISupplierActivitiesAggregate } from 'app/views/planning/model/supplier-activities-aggregate';
import { IActivityStock } from 'app/views/suppliers/model/ActivityStock';
import { IReportedActivity } from 'app/views/suppliers/model/IReportedActivity';

@Injectable({
  providedIn: 'root'
})
export class FinancialService  extends BaseService {

  constructor(private http: HttpClient, private configService: ConfigurationService) {
    super("FinancialService");
  }
  
  //#region [stocks]
 getStocks(): Promise<Array<IActivityStock>> {

    return this.http.get(this.configService.getApiUrl.call(this) + '/stocks').toPromise<any>()

  }
  
  getStockDetails(stockId:string): Promise<IActivityStock> {

    return this.http.get(this.configService.getApiUrl.call(this) + '/stock/details/' + stockId).toPromise<any>()

  }

   getStockPendingActivitiesAccountant(stockId:string): Promise<Array<ISupplierActivitiesAggregate>> {

    return this.http.get(this.configService.getApiUrl.call(this) + '/stock/pending-confirm/accountant/' + stockId).toPromise<any>()

  }
  
  updateStatusStock(obj: IActivityStock): Promise < IActivityStock > {

    return this.http.put(this.configService.getApiUrl.call(this) + '/stock/status', obj).toPromise < any > ();

  }

  getStockPaymentActivities(stockId:string,connectionActivityId:string): Promise<Array<IReportedActivity>> {

    return this.http.get(this.configService.getApiUrl.call(this) + '/stock/payment-confirm/' + stockId + '/' + connectionActivityId).toPromise<any>()

  }
  //#endregion
}
