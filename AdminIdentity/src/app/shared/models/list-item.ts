export interface IListItem {
  Id?: number;
  Key?: number;
  Text?: string;
  ListTypeId?: number;
  IsValid?: boolean;
  Description?: string;
}

export class ListItem implements IListItem {
  Text?: string;
  Description?: string;
  constructor(public Key?: number, public ListTypeId?: number,public IsValid: boolean = true) {
  }
}


