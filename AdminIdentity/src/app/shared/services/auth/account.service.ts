import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BaseService } from 'app/core/abstract/base-service';
import { ConfigurationService } from 'app/core/services/configuration.service';
import { TokenResponse } from 'app/shared/models/token-response';

@Injectable({
  providedIn: 'root'
})
export class AccountService extends BaseService {

  constructor(private http: HttpClient, private configService: ConfigurationService) {
    super("AccountService");
  }

  login(mail:string,otpnumber:string): Promise<TokenResponse> {

        return this.http.get(this.configService.getApiUrl.call(this) + '/' + mail + '/' + otpnumber).toPromise<any>();

  }

  createOtp(mail: string, username: string): Promise<any> {
     
    return this.http.get(this.configService.getApiUrl.call(this) + "/otp" + '/' + mail + '/' + username).toPromise<any>();
    
  }

  getIapToken(): Observable<{ token: string }> {
    return this.http.get<{ token: string }>(this.configService.getApiUrl.call(this) + '/GetIapToken');
  }
}
