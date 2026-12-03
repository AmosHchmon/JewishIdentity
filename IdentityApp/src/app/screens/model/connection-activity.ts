export interface IConnectionActivity{
  Id: number | null;
  SupplierConnectionId: string;
  ActivityId: number | null;
  ActivityName: string;
  UnitCost: number | null;
  UnitQuentity: number | null;
  Coordinators: string[];
  Remarks: string;
}
