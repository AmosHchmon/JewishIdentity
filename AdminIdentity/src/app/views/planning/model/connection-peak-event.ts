export interface IConnectionPeakEvent {
    Id?: number;
    SupplierConnectionId?: string;
    PeakEventId?: number;
    PeakEventName?: string;
    Budget?:number;
    IsAdminApprove?: boolean;
    Remarks?: string;
    Readonly?:boolean;
}