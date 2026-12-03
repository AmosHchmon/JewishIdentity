import { IMember } from './../../model/member';
import { Component, OnInit } from '@angular/core';
import { TokenResponse } from 'src/app/shared/model/token-response';
import { Router } from '@angular/router';
import { AlertService } from 'src/app/core/services/alert.service';
import { AccountService } from 'src/app/shared/auth/account.service';
import { AuthContextService } from 'src/app/shared/auth/auth-context.service';
import { AlertType } from 'src/app/core/enums/alert.enum';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  public member: IMember = {};
  public IsOtpState = false;
  public selectedChannel: 'SMS' | 'Email' = 'SMS';

  constructor(
    private router: Router,
    private alertService: AlertService,
    private accountService: AccountService,
    public authCtx: AuthContextService
  ) { }

  ngOnInit(): void {
  }

  async onSignIn() {
    try {
      const recipient = this.selectedChannel === 'Email'
        ? this.member.Mail
        : (this.member.PhoneNumber || this.member.Mail);

      if (!recipient || !this.member.OtpNumber) {
        return;
      }

      const token: TokenResponse = await this.accountService.verifyOtpLogin(recipient, String(this.member.OtpNumber));

      this.authCtx.Token = token.Token;
      this.router.navigate(["home"]);

    } catch (error) {
      this.handleError(error);
    }
  }

  async onSendCode() {
  try {
    const channelCode = this.selectedChannel === 'Email' ? 1 : 0;
    const recipient = this.selectedChannel === 'Email' ? this.member.Mail : this.member.PhoneNumber;

    if (!recipient) {
      return;
    }

    const resp = await this.accountService.sendOtp(recipient, channelCode, this.member.UserName);

    const displayMsg = resp?.Message || resp?.StatusDescription || "קוד אימות נשלח בהצלחה";

    if (resp && resp.Success === false) {
      this.alertService.alert(AlertType.Error, { ClientMessage: displayMsg });
    } else {
      this.alertService.alert(AlertType.Success, { ClientMessage: displayMsg });
      this.IsOtpState = true;

      // הפעלת לכידת SMS אוטומטית (רלוונטי רק למכשירים תומכים ובבחירת SMS)
      if (this.selectedChannel === 'SMS' && 'OTPCredential' in window) {
        const ac = new AbortController();

        (navigator as any).credentials.get({
          otp: { transport: ['sms'] },
          signal: ac.signal
        }).then((otp: any) => {
          if (otp && otp.code) {
            this.member.OtpNumber = otp.code; // הזנה אוטומטית של הקוד לשדה
          }
        }).catch(() => {
          // במידה והמשתמש ביטל או שיש חריגה, הזיהוי דרך המקלדת (autocomplete) עדיין עובד כרגיל
        });
      }
    }

  } catch (error) {
    this.handleError(error);
  }
}

  private handleError(error: any) {
    if (error instanceof HttpErrorResponse) {
      this.alertService.error(error);
    } else {
      const msg = typeof error === 'string' ? error : (error?.message || 'אירעה שגיאה בתהליך האימות');
      this.alertService.alert(AlertType.Error, { ClientMessage: msg });
    }
  }
}
