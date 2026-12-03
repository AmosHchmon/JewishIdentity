import { IActivity } from "./activity";
import { IConnectionActivity } from "./connection-activity";

export interface IReportedActivity {
  Id?: number;
  ConnectionActivityId?: number;
  StatusId?: number;
  Status?: string;
  ActivityId?: number;
  Description?: any;
  Content?: string;
  ContactPhoneNumber?: string;
  CityId?: number;
  Date?: any;
  StartTime?: string;
  EndTime?: string;
  AssignBy?: string;
  ReportedBy?: string;
  Participants?: number;
  ActualParticipants?: number;
  Location?: string;
  Latitude?: number;
  Longitude?: number;
  TargetAudienceId?: number;
  SupplierConnectionId?: string;
  IsRepeat?: boolean;
  IsDone?: boolean;
  RepeatTypeId?: number;
  InspectStatusId?: number;
  InspectRemarks?: string;
  Activity?: IActivity;
  ConnectionActivity?: IConnectionActivity;
}


