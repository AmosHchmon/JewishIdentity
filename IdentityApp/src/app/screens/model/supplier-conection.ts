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
    TotalBudget?:number;
    ProjectManagerId?: number;
    MemberId?: number;
    ProjectManagerName?: string;
    TotalPeakEvents?: number;
    TotalActivities?: number;
}