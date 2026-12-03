import { IMember } from './../../screens/model/member';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BaseService } from 'src/app/core/abstract/base-service';
import { ConfigurationService } from 'src/app/core/services/configuration.service';
import { TokenResponse } from '../model/token-response';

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

  sendSmsOtp(phoneNumber: string, username?: string): Promise<any> {
    return this.sendOtp(phoneNumber, 0, username);
  }

  sendOtp(recipient: string, channel: number = 0, username?: string): Promise<any> {
    return this.http.post<any>(this.configService.getApiUrl.call(this) + '/send-otp', {
      recipient: recipient,
      phoneNumber: recipient,
      email: recipient,
      channel: channel,
      userName: username
    }).toPromise();
  }

  verifyOtpLogin(phoneNumber: string, otpNumber: string): Promise<TokenResponse> {
    return this.http.post<TokenResponse>(this.configService.getApiUrl.call(this) + '/verify-otp', {
      phoneNumber: phoneNumber,
      email: phoneNumber,
      otpNumber: otpNumber
    }).toPromise();
  }

  getProfile(): Promise<IMember> {

    return this.http.get(this.configService.getApiUrl.call(this) + '/profile' ).toPromise<any>();

}
}
