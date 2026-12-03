import { AfterViewInit, Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CalendarView, CalendarEvent, CalendarEventAction, CalendarEventTimesChangedEvent } from 'angular-calendar';
import { WeekDay } from 'calendar-utils';
import { subDays, startOfDay, addDays, endOfMonth, addHours, isSameMonth, isSameDay, endOfDay } from 'date-fns';
import { id } from 'date-fns/locale';
import { ToastrService } from 'ngx-toastr';
import { Subject } from 'rxjs';
import { AlertService } from 'src/app/core/services/alert.service';
import { AppContextService } from 'src/app/shared/services/app-context.service';
import { IReportedActivity } from '../../model/reported-activity';
import { MobileService } from '../../services/mobile.service';

const colors: any = {
  red: {
    primary: '#ad2121',
    secondary: '#FAE3E3',
  },
  blue: {
    primary: '#1e90ff',
    secondary: '#D1E8FF',
  },
  yellow: {
    primary: '#e3bc08',
    secondary: '#FDF1BA',
  },
};

@Component({
  selector: 'app-calendar',
  templateUrl: './calendar.component.html',
  styleUrls: ['./calendar.component.scss']
})
export class CalendarComponent implements OnInit {


@ViewChild('modalContent', { static: true }) modalContent: TemplateRef<any>;

  view: number;

  viewDate: Date = new Date();

  modalData: {
    action: string;
    event: CalendarEvent;
  };

  actions: CalendarEventAction[] = [
    {
      label: '<i class="fas fa-fw fa-pencil-alt"></i>',
      a11yLabel: 'Edit',
      onClick: ({ event }: { event: CalendarEvent }): void => {
        this.handleEvent('Edited', event);
      },
    },
    {
      label: '<i class="fas fa-fw fa-trash-alt"></i>',
      a11yLabel: 'Delete',
      onClick: ({ event }: { event: CalendarEvent }): void => {
        this.events = this.events.filter((iEvent) => iEvent !== event);
        this.handleEvent('Deleted', event);
      },
    },
  ];

  refresh = new Subject<void>();

  events: CalendarEvent[] = [
    // {
    //   start: subDays(startOfDay(new Date()), 1),
    //   end: addDays(new Date(), 1),
    //   title: 'A 3 day event',
    //   color: colors.red,
    //   actions: this.actions,
    //   allDay: true,
    //   resizable: {
    //     beforeStart: true,
    //     afterEnd: true,
    //   },
    //   draggable: true,
    // },
    // {
    //   start: startOfDay(new Date()),
    //   title: 'An event with no end date',
    //   color: colors.yellow,
    //   actions: this.actions,
    // },
    // {
    //   start: subDays(endOfMonth(new Date()), 3),
    //   end: addDays(endOfMonth(new Date()), 3),
    //   title: 'A long event that spans 2 months',
    //   color: colors.blue,
    //   allDay: true,
    // },
    // {
    //   start: addHours(startOfDay(new Date()), 2),
    //   end: addHours(new Date(), 2),
    //   title: 'A draggable and resizable event',
    //   color: colors.yellow,
    //   actions: this.actions,
    //   resizable: {
    //     beforeStart: true,
    //     afterEnd: true,
    //   },
    //   draggable: true,
    // },
  ];

  activeDayIsOpen: boolean = true;
  activities:Array<IReportedActivity> = [];
  // columnHeaders: WeekDay[] = [{day:1},{day:2}]

  constructor( private alertService:AlertService,
    private router: Router,
    private route: ActivatedRoute,
    public appCtx:AppContextService,
    public mobileService:MobileService) {}


  dayClicked({ date, events }: { date: Date; events: CalendarEvent[] }): void {

    if (isSameMonth(date, this.viewDate)) {
      if (
        (isSameDay(this.viewDate, date) && this.activeDayIsOpen === true) ||
        events.length === 0
      ) {
        this.activeDayIsOpen = false;
      } else {
        this.activeDayIsOpen = true;
      }
      this.viewDate = date;

        this.setCalendarHeader();
    }
  }

  eventTimesChanged({
    event,
    newStart,
    newEnd,
  }: CalendarEventTimesChangedEvent): void {
    this.events = this.events.map((iEvent) => {
      if (iEvent === event) {
        return {
          ...event,
          start: newStart,
          end: newEnd,
        };
      }
      return iEvent;
    });
    this.handleEvent('Dropped or resized', event);
  }

  handleEvent(action: string, event: CalendarEvent): void {
    this.modalData = { event, action };
    this.router.navigate(["activities/activity/" + event.id]);
  }

  addEvent(): void {
    this.events = [
      ...this.events,
      {
        title: 'New event',
        start: startOfDay(new Date()),
        end: endOfDay(new Date()),
        color: colors.red,
        draggable: true,
        resizable: {
          beforeStart: true,
          afterEnd: true,
        },
      },
    ];
  }

  deleteEvent(eventToDelete: CalendarEvent) {
    this.events = this.events.filter((event) => event !== eventToDelete);
  }

  async ngOnInit() {

    try {

      const state = parseInt(this.route.snapshot.paramMap.get('state'));

      this.view = state;

      this.activities = await this.mobileService.getReportedActivities(this.appCtx.SupplierConnectionId);

      for (const item of this.activities) {
        var event:CalendarEvent = {
            id:item.Id,
            start : new Date(item.Date),
            title : item.Activity?.Name + " - " + item.Location,
            actions: this.actions,
        }

        switch (item.ConnectionActivity.Id) {
          case 1:
            event.color = colors.yellow;
            break;
          case 2:
            event.color = colors.red;
            break;
          case 3:
            event.color = colors.blue;
            break;
          default:
            break;
        }

        this.events.push(event);

        this.refresh.next();

      }

    } catch (error) {
       this.alertService.error(error);
    }


    }

    setCalendarHeader() {
      document.querySelectorAll("div[role='columnheader']").forEach((x:any)=>{
        x.innerHTML = x.innerHTML.replace("יום","").trim();
        x.innerText = x.innerText.replace("יום","").trim();
      });
  }

}
