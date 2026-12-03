import { Injectable } from '@angular/core';
import { AlertType } from '../enums/alert.enum';
import { IAppResponse } from '../model/app.error-response';
import { IAlertModel } from '../model/alert.model';
import { HttpErrorResponse } from '@angular/common/http';
import { AppResponse } from '../model/app.response';
import { DialogMessage } from '../static/messages';
import { ToastrService } from 'ngx-toastr';

@Injectable()
export class AlertService {
  constructor(private toasterService: ToastrService) {

  }

  error(errRes: HttpErrorResponse, alertType: AlertType = AlertType.Error) {

    let errorAppRes: IAppResponse;

    if (errRes.status == 400) {
      errorAppRes = this.joinValidationErrorArray(errRes.error)
    } else {
      errorAppRes = <IAppResponse>(<HttpErrorResponse>errRes).error;
    }

    console.log(errorAppRes);

    let alertModel: IAlertModel = {
      Title: errorAppRes.Title == undefined ? DialogMessage.SystemMessage : errorAppRes.Title,
      ClientMessage: errorAppRes.ErrorMessage == undefined ? DialogMessage.GeneralMeassge : errorAppRes.ErrorMessage
    }

     this.toasterService.error(alertModel?.ClientMessage,alertModel.Title);

  }

  alert(alertType: AlertType, appRes: AppResponse) {

    let alertModel: IAlertModel = {
      Title: appRes.Title == undefined ? DialogMessage.SystemMessage : appRes.Title,
      ClientMessage: appRes.ClientMessage == undefined ? DialogMessage.GeneralMeassge : appRes.ClientMessage
    }

    switch (alertType) {
      case AlertType.Success:
        this.toasterService.success(alertModel?.ClientMessage,alertModel.Title);
        break;
      case AlertType.Info:
        this.toasterService.info(alertModel?.ClientMessage,alertModel.Title);
        break;
      case AlertType.Warning:
        this.toasterService.warning(alertModel?.ClientMessage,alertModel.Title);
        break;
      case AlertType.Error:
      this.toasterService.error(alertModel?.ClientMessage,alertModel.Title);
        break;
      default:
      this.toasterService.info(alertModel?.ClientMessage,alertModel.Title);
    }

  }

  private joinValidationErrorArray(res: Array<Array<string>>): IAppResponse {

    let result: IAppResponse = { ErrorMessage: DialogMessage.BadRequest };

    let msgStr: string = '';

    if (res == null)
      return result;

    for (var prop in res) {
      msgStr += `${prop}:${res[prop][0]}<br>`;
    }

    result.ErrorMessage = msgStr;

    return result;

  }
}
