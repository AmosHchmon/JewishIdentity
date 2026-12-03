
export interface IConnectionActivity {
    Id?: number;
    ActivityId?: number;
    SupplierConnectionId?:string;
    ActivityName?: string;
    UnitCost?: number;
    TotalBudget?: number;
    UsedBudget?:number;
    UnitQuentity?: number;
    Coordinators?:Array<string>;
    Remarks?: string;
    Readonly?:boolean;
}
