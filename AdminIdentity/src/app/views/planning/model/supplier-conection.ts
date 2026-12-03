import { IFileResult } from "app/shared/file-upload/model/file-result.model";

export interface ISupplierConnection {
    Id?: string;
    SupplierId?: number;
    SupplierName?: string;
    StatusId?: number;
    Status?: string;
    ProjectId?: number;
    ProjectName?: string;
    StartDate?: Date;
    EndDate?: Date;
    BudgetFrame?:number;
    PeakEventBudget?:number;
    AdvertisingMarketingBudget?:number;
    ProjectManagerId?: number;
    MemberId?: number;
    ProjectManagerName?: string;
    TotalPeakEvents?: number;
    TotalActivities?: number;
    ConnectionFiles?: Array<IFileResult>;
}