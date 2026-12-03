import { TokenResponse } from 'app/shared/models/token-response';
import { Component, inject, OnInit, ViewChild, OnDestroy, AfterViewInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MatButton } from '@angular/material/button';
import { MatProgressBar } from '@angular/material/progress-bar';
import { Validators, UntypedFormGroup, UntypedFormControl } from '@angular/forms';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { AppLoaderService } from '../../../shared/services/app-loader/app-loader.service';
import { JwtAuthService } from '../../../shared/services/auth/jwt-auth.service';
import { AccountService } from 'app/shared/services/auth/account.service';
import { AuthContextService } from 'app/core/services/auth-context.service';
import { AlertService } from 'app/core/services/alert.service';
import { DialogMessage } from 'app/core/static/messages';
import { AlertType } from 'app/core/enums/alert.enum';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  @ViewChild(MatProgressBar) progressBar: MatProgressBar;
  @ViewChild(MatButton) submitButton: MatButton;

  signinForm: UntypedFormGroup;
  otpForm: UntypedFormGroup;
  public IsOtpState = false;

  errorMsg = '';
  // return: string;

  private _unsubscribeAll: Subject<any>;

  constructor(
    private jwtAuth: JwtAuthService,
    private egretLoader: AppLoaderService,
    private router: Router,
    private route: ActivatedRoute,
    private alertService: AlertService,
    private accountService:AccountService,
    public authCtx:AuthContextService,
  ) {
    this._unsubscribeAll = new Subject();
  }

  ngOnInit() {

    this.signinForm = new UntypedFormGroup({
      username: new UntypedFormControl(null, Validators.required),
      email: new UntypedFormControl(null, Validators.required),
    });

    this.otpForm = new UntypedFormGroup({
      email: new UntypedFormControl({value : null,disabled: true}, Validators.required),
      otpNumber: new UntypedFormControl(null, Validators.required),
    });

  }


  ngOnDestroy() {
    this._unsubscribeAll.next();
    this._unsubscribeAll.complete();
  }


  async onSendCode() {

    try {
      
      var otpNumber = await this.accountService.createOtp(this.signinForm.controls["email"].value, this.signinForm.controls["username"].value);

      this.otpForm.controls["email"].setValue(this.signinForm.controls["email"].value);

      this.IsOtpState = true;

      alert(otpNumber);

    } catch (error) {
      this.alertService.error(error);
    }
  }

  private iapAccountService = inject(AccountService);

  checkIapToken() {
    this.iapAccountService.getIapToken().subscribe({
      next: (res) => alert(res.token),
      error: (err) => alert(err?.error?.error || err?.message || 'Error')
    });
  }

  async signin() {

    try {
       
      var token:TokenResponse = await this.accountService.login(this.otpForm.controls["email"].value,this.otpForm.controls["otpNumber"].value)

      this.authCtx.Token = token.Token;

      this.authCtx.Member = token.Member;

      this.router.navigate(["/"])

    } catch (error) {
        this.alertService.error(error);
    }
    
  }

 

}

