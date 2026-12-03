import { IFileResult } from "app/shared/file-upload/model/file-result.model";

export interface IActivityStock {
    Id?: number;
    Name?: string;
    SupplierConnectionId?: string;
    SupplierName?: string;
    TotalBudget?: number;
    StatusId?: number;
    Status?: string;
    SendDate?: Date;
    TotalActivities?: number;
    TotalSendActivities?: number;
    Readonly?: boolean;
    IsAllAccountantConfirmed?: boolean;
    IsAllAdministrationConfirmed?: boolean;
    Files?: Array<IFileResult>;
}

