import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BaseService } from 'app/core/abstract/base-service';
import { ConfigurationService } from 'app/core/services/configuration.service';
import { IPeakEvent } from '../model/peak-event';

@Injectable({
  providedIn: 'root'
})
export class PeakEventService  extends BaseService {

  constructor(private http: HttpClient, private configService: ConfigurationService) {
    super("PeakEventService");
  }

  updateItem(obj: IPeakEvent): Promise < IPeakEvent > {

    return this.http.put(this.configService.getApiUrl.call(this), obj).toPromise < any > ();

  }

  createItem(obj: IPeakEvent): Promise < IPeakEvent > {

    return this.http.post(this.configService.getApiUrl.call(this), obj).toPromise < any > ();

  }

  deleteItem(id: number): Promise < any > {

    return this.http.delete(this.configService.getApiUrl.call(this) + '/' + id).toPromise();

  }

  getEvents(): Promise < Array < IPeakEvent >> {

    return this.http.get(this.configService.getApiUrl.call(this)).toPromise < any > ();

  }
}

