export interface ISupplierActivitiesAggregate {
    ActivityTypeName?: string;
    ConnectionActivityId?: number;
    Total?: number;
    AdministraionConfirm?: number;
    Assigned?: number;
    WorkPlansConfirmed?: number;
    PendingFinancialConfirm?: number;
    FinancialConfirmed?: number;
    FinancialRejected?: number;
    FinancialExceptionalConfirmed?: number;
    Done?: number;
}