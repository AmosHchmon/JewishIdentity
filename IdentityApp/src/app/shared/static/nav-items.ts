import { IMenuItem } from "../model/menu-item";

export const HomeMenuItems: Array<IMenuItem> = [
  {
    name: "שיבוץ פעילויות",
    module: "online",
    url: "/activities/activity",
    icon: "local_activity",
    imagePath : "assets/images/home/shibuts.png",
    bgcolor:"#57c6f9"
  },
  {
    name: "לוח שנה",
    module: "online",
    url: "/activities/calendar/0",
    icon: "calendar_month",
    imagePath : "assets/images/home/calendar.png",
    bgcolor:"#f9b35e"
  },
  {
    name: "תוכנית עבודה",
    module: "online",
    url: "/activities/workplan",
    icon: "receipt_long",
    imagePath : "assets/images/home/plans.png",
    bgcolor:"#9296e4"
  },
  {
    name: "המשימות שלי",
    module: "online",
    url: "/",
    icon: "task_alt",
    imagePath : "assets/images/home/goals.png",
    bgcolor:"#f97b81"
  },
  {
    name: "דיווח קיום פעילות",
    module: "online",
    url: "/activities/calendar/2",
    icon: "note_alt",
    imagePath : "assets/images/home/report.png",
    bgcolor:"#29c2b3"
  },
  {
    name: "הודעות",
    module: "online",
    url: "/",
    icon: "notifications",
    imagePath : "assets/images/home/message.png",
    bgcolor:"#6fcc6f",
    isBadge:true
  },
  ];
