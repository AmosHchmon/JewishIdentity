using Core.Helpers;
using DataModel;
using DataModel.Entities;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Identity.Services.DbServices
{
    public class CoordinatorService
    {
        readonly IdentityContext ctx;
        public CoordinatorService(IdentityContext ctx)
        {
            this.ctx = ctx;
        }

        public async Task<List<SupplierConnection>> GetMyProjects(List<Guid?> porjectsIds)
        {
            return await ctx.SupplierConnections.Where(x => porjectsIds.Contains(x.Id))
                .Include(x => x.Project)
                .ToListAsync();
        }

        public async Task<List<SupplierConnection>> GetAllProjects()
        {
            return await ctx.SupplierConnections
                .Include(x => x.Project)
                .ToListAsync();
        }

        public async Task<List<ConnectionActivity>> GetMyActivitiesSuppliers(List<int?> activitiesIds)
        {
            return await ctx.ConnectionActivities.Where(x => activitiesIds.Contains(x.Id))
                .Include(x => x.Activity)
                .ToListAsync();
        }

        public async Task<List<ConnectionActivity>> GetAllActivitiesSuppliers()
        {
            return await ctx.ConnectionActivities
                .Include(x => x.Activity)
                .ToListAsync();
        }

        public async Task<List<ReportedActivity>> GetReportedActivities(Guid? memberId, Guid? SupplierConnectionId)
        {
            return await ctx.ReportedActivities.Where(x => x.SupplierConnectionId == SupplierConnectionId && x.AssignBy == memberId)
                .Include(x => x.ConnectionActivity)
                .Include(x => x.Activity)
                .ToListAsync();
        }

        public async Task<List<ReportedActivity>> GetAllReportedActivities(Guid? SupplierConnectionId)
        {
            return await ctx.ReportedActivities.Where(x => x.SupplierConnectionId == SupplierConnectionId)
                .Include(x => x.ConnectionActivity)
                .Include(x => x.Activity)
                .ToListAsync();
        }

        public async Task<ReportedActivity> GetReportedActivityById(int? ReportedActivityId)
        {
            return await ctx.ReportedActivities
                .Include(x => x.ConnectionActivity)
                .Include(x => x.Activity)
                .Include(s => s.Status)
                .FirstAsync(x => x.Id == ReportedActivityId);

        }

        public async Task<ReportedActivity> AddActivity(ReportedActivity item)
        {
            List<DateTime> activitiesDate = new();
            List<ReportedActivity> activities = new() { item };
            ReportedActivity reportedActivity;

            if (item.IsRepeat)
            {
                var date = (DateTime)item.Date;
                // first generate all dates in the month of 'date'
                var dates = Enumerable.Range(1, DateTime.DaysInMonth(date.Year, date.Month)).Select(n => new DateTime(date.Year, date.Month, n)).Where(x => x.Date > date);

                // then filter the only the start of weeks
                activitiesDate = (from d in dates
                                  where d.DayOfWeek == date.DayOfWeek
                                  select d).ToList();
            }

            item.UpdateBy = item.AssignBy;

            item.CreatedOn = DateTime.Now;

            item.StatusId = (int)ActivityStatus.Assigned;

            foreach (var repeatDate in activitiesDate)
            {
                reportedActivity = item.Clone();

                reportedActivity.Date = repeatDate;

                activities.Add(reportedActivity);
            }

            ctx.ReportedActivities.AddRange(activities);

            await ctx.SaveChangesAsync();

            return await ctx.ReportedActivities.FindAsync(item.Id);
        }

        public async Task<ReportedActivity> UpdateActivity(ReportedActivity item, Guid? memberId)
        {
            var reportedActivity = await ctx.ReportedActivities.FirstOrDefaultAsync(x => x.Id == item.Id);

            if (reportedActivity == null)
                throw new InvalidOperationException("The item not exist for update the id:" + reportedActivity.Id);

            item.CreatedOn = reportedActivity.CreatedOn;

            item.AssignBy = reportedActivity.AssignBy;

            item.UpdateBy = memberId;

            item.UpdateOn = DateTime.Now;

            ctx.ReportedActivities.Update(item);

            await ctx.SaveChangesAsync();

            return await ctx.ReportedActivities
                            .Include(m => m.Reporter)
                            .Include(x => x.Activity)
                            .Include(x => x.Status)
                            .FirstOrDefaultAsync(x => x.Id == item.Id);
        }

        public async Task<ReportedActivity> VerifyActivity(ReportedActivity item, Guid? memberId)
        {
            var reportedActivity = await ctx.ReportedActivities.FirstOrDefaultAsync(x => x.Id == item.Id);

            if (reportedActivity == null)
                throw new InvalidOperationException("The item not exist for update the id:" + reportedActivity.Id);

            item.InspectedBy = reportedActivity.InspectedBy;

            item.InspectStatusId = reportedActivity.InspectStatusId;

            item.InspectRemarks = reportedActivity.InspectRemarks;

            item.UpdateOn = DateTime.Now;

            ctx.ReportedActivities.Update(item);

            await ctx.SaveChangesAsync();

            return await ctx.ReportedActivities
                            .Include(m => m.Reporter)
                            .Include(x => x.Activity)
                            .Include(x => x.Status)
                            .FirstOrDefaultAsync(x => x.Id == item.Id);
        }

        public async Task<ReportedActivity> AttachActivityStock(ReportedActivity item, Guid? memberId)
        {
            var reportedActivity = await ctx.ReportedActivities.FirstOrDefaultAsync(x => x.Id == item.Id);

            var currentStock = await ctx.ActivityStocks.SingleOrDefaultAsync(x => x.SupplierConnectionId == item.SupplierConnectionId && x.StatusId == (int)StockStatus.Ready);

            if (reportedActivity == null && currentStock == null)
                throw new InvalidOperationException("Does not exist ready stock for the supplier");

            reportedActivity.UpdateBy = memberId;

            reportedActivity.UpdateOn = DateTime.Now;

            reportedActivity.StatusId = item.StatusId;

            switch ((ActivityStatus)item.StatusId)
            {
                case ActivityStatus.Assigned:
                case ActivityStatus.Canceled:
                case ActivityStatus.WorkPlansConfirmed:
                    reportedActivity.ActivityStockId = null;
                    break;
                case ActivityStatus.ReadyToSend:
                case ActivityStatus.ApprovalPassed:
                case ActivityStatus.AdminintrationConfirmed:
                case ActivityStatus.AdminintrationRejected:
                    reportedActivity.ActivityStockId = currentStock.Id;
                    break;
            }

            //reportedActivity.ActivityStockId = item.StatusId == (int)ActivityStatus.ReadyToSend ? currentStock.Id :  null;

            ctx.ReportedActivities.Update(reportedActivity);

            await ctx.SaveChangesAsync();

            return await ctx.ReportedActivities
                            .Include(m => m.Reporter)
                            .Include(x => x.Activity)
                            .Include(x => x.Status)
                            .Include(s => s.ActivityStock)
                            .FirstOrDefaultAsync(x => x.Id == item.Id);

        }

    }
}
