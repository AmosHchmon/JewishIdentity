import {
  HttpClient
} from '@angular/common/http';
import {
  Injectable
} from '@angular/core';
import {
  BaseService
} from 'app/core/abstract/base-service';
import {
  ConfigurationService
} from 'app/core/services/configuration.service';
import {
  ISupplier
} from '../model/supplier';

@Injectable({
  providedIn: 'root'
})
export class SupplierService extends BaseService {

  constructor(private http: HttpClient, private configService: ConfigurationService) {
    super("SupplierService");
  }

  updateItem(obj: ISupplier): Promise < ISupplier > {

    return this.http.put(this.configService.getApiUrl.call(this), obj).toPromise < any > ();

  }

  createItem(obj: ISupplier): Promise < ISupplier > {

    return this.http.post(this.configService.getApiUrl.call(this), obj).toPromise < any > ();

  }

  deleteItem(id: number): Promise < any > {

    return this.http.delete(this.configService.getApiUrl.call(this) + '/' + id).toPromise();

  }

  getSupplierList(): Promise < Array < ISupplier >> {

    return this.http.get(this.configService.getApiUrl.call(this)).toPromise < any > ();

  }

}