export interface IMenuItem {
  name: string;
  module: string;
  page?: string;
  url: string;
  icon?: string;
  imagePath?: string;
  showInMenu?: boolean;
  bgcolor?:string;
  isBadge?:boolean;
}
