import { ActivityConditionType } from "app/core/enums/list-type.enum";

export interface IConnectionActivityCondition {
    Id?: number;
    ConnectionActivityId?: number;
    Quentity?: number;
    Remarks?: string;
    ActivityConditionTypeId?: ActivityConditionType;
    ActivityConditionTypeDesc?:string;
}
