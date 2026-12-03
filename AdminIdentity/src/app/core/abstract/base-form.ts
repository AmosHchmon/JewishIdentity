import { enmValidatioMessage } from "../../core/validation/enum/validation-message";

export abstract class BaseForm {

  public validationMsg = enmValidatioMessage;

  constructor() {
  }

}
