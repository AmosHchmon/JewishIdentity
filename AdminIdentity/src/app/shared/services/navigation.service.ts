import { Injectable } from '@angular/core';
import { enmMemberType } from 'app/core/enums/list-type.enum';
import { BehaviorSubject } from 'rxjs';

interface IMenuItem {
  type: string; // Possible values: link/dropDown/icon/separator/extLink
  name?: string; // Used as display text for item and title for separator type
  state?: string; // Router state
  roleId?: enmMemberType[]; // Router state
  icon?: string; // Material icon name
  svgIcon?: string; // UI Lib icon name
  tooltip?: string; // Tooltip text
  disabled?: boolean; // If true, item will not be appeared in sidenav.
  sub?: IChildItem[]; // Dropdown items
  badges?: IBadge[];
}
interface IChildItem {
  type?: string;
  name: string; // Display text
  state?: string; // Router state
  icon?: string;  // Material icon name
  svgIcon?: string; // UI Lib icon name
  sub?: IChildItem[];
}

interface IBadge {
  color: string; // primary/accent/warn/hex color codes(#fff000)
  value: string; // Display text
}

@Injectable()
export class NavigationService {
  iconMenu: IMenuItem[] = [
    // {
    //   name: 'HOME',
    //   type: 'icon',
    //   tooltip: 'Home',
    //   icon: 'home',
    //   state: 'home'
    // },
    // {
    //   name: 'PROFILE',
    //   type: 'icon',
    //   tooltip: 'Profile',
    //   icon: 'person',
    //   state: 'profile/overview'
    // },
    // {
    //   name: 'TOUR',
    //   type: 'icon',
    //   tooltip: 'Tour',
    //   icon: 'flight_takeoff',
    //   state: 'tour'
    // },
    // {
    //   type: 'separator',
    //   name: 'Main Items'
    // },
    {
      name: 'ניהול',
      type: 'dropDown',
      icon: 'dashboard',
      state: 'admin',
      roleId :[enmMemberType.Administration,enmMemberType.SystemManager],
      sub: [
        { name: 'פרויקטים', state: 'project' },
        { name: 'ספקים', state: 'supplier' },
        { name: 'משתמשים', state: 'member' },
        { name: 'רשימות', state: 'list' },
        { name: 'פעילויות', state: 'activities' },
        { name: 'אירועי שיא', state: 'events' }
      ]
    },
    {
      name: 'תכנון',
      type: 'dropDown',
      tooltip: 'Dialogs',
      icon: 'settings_suggest',
      state: 'plan',
      roleId :[enmMemberType.Administration,enmMemberType.SystemManager],
       sub: [
        { name: 'התקשרויות', state: 'connection-list' },
      ]
    },
    {
      name: 'ספקים',
      type: 'dropDown',
      tooltip: 'Dialogs',
      icon: 'handshake',
      state: 'supplier',
      roleId :[enmMemberType.ProjectManager,enmMemberType.SystemManager],
       sub: [
        { name: 'פרויקטים', state: 'supplier-project' },
      ]
    },
    {
      name: 'תשלומים',
      type: 'dropDown',
      tooltip: 'Documentation',
      icon: 'receipt',
      state: 'financial',
      roleId :[enmMemberType.Accountant,enmMemberType.SystemManager],
       sub: [
        { name: 'שידורים לאישור', state: 'pending-stocks' },
      ]
    }
  ];


  // Icon menu TITLE at the very top of navigation.
  // This title will appear if any icon type item is present in menu.
  iconTypeMenuTitle = 'Frequently Accessed';
  // sets iconMenu as default;
  menuItems = new BehaviorSubject<IMenuItem[]>(this.iconMenu);
  // navigation component has subscribed to this Observable
  menuItems$ = this.menuItems.asObservable();
  constructor() {}

  
  // You can customize this method to supply different menu for
  // different user type.
  publishNavigationChange(menuType: string) {
    
    this.menuItems.next(this.iconMenu);

  }
}
