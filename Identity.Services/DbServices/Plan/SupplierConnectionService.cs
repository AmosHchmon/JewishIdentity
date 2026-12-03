using Core.Helpers;
using DataModel;
using DataModel.Entities;
using DataModel.QueryEntity;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Z.EntityFramework.Plus;

namespace Identity.Services.DbServices.Plan
{
    public class SupplierConnectionService
    {
        readonly IdentityContext ctx;
        public SupplierConnectionService(IdentityContext ctx)
        {
            this.ctx = ctx;
        }

        public async Task<List<SupplierConnection>> GetSupplierConnections()
        {
            return await ctx.SupplierConnections
                .Include(p => p.Project)
                .Include(pm => pm.ProjectManager)
                .Include(s => s.Supplier)
                .Include(x => x.Status)
                .Include(a => a.Activities).ThenInclude(x => x.ReportedActivities)
                .Include(e => e.PeakEvents)
                .ToListAsync();
        }

        public async Task<SupplierConnection> GetSupplierConnection(Guid? id)
        {
            return await ctx.SupplierConnections
                .Include(p => p.Project)
                .Include(p => p.Supplier)
                .Include(m => m.ProjectManager)
                .Include(s => s.Status)
                .Include(f => f.ConnectionFile)
                .SingleOrDefaultAsync(x => x.Id == id);
        }

        public async Task<SupplierConnection> AddSupplierConnection(SupplierConnection item)
        {
            item.StatusId = (int)ConnectionStatus.Opened;

            item.CreatedOn = DateTime.Now;

            ctx.SupplierConnections.Add(item);

            await ctx.SaveChangesAsync();

            return await ctx.SupplierConnections.Include(s => s.Status).Include(f => f.ConnectionFile).SingleOrDefaultAsync(x => x.Id == item.Id);
        }

        public async Task<SupplierConnection> UpdateSupplierConnection(SupplierConnection item)
        {
            var connection = await ctx.SupplierConnections.AsNoTracking().SingleOrDefaultAsync(x => x.Id == item.Id);

            item.CreatedOn = connection.CreatedOn;

            item.UpdateOn = DateTime.Now;

            ctx.SupplierConnections.Update(item);

            await ctx.SaveChangesAsync();

            return await ctx.SupplierConnections.Include(s => s.Status).Include(f => f.ConnectionFile).SingleOrDefaultAsync(x => x.Id == item.Id);
        }

        #region [activities]

        public async Task<List<ConnectionActivity>> GetSupplierConnectionActivities(Guid? supplierConnectionId)
        {
            return await ctx.ConnectionActivities
                .Include(x => x.Activity)
                .Include(x => x.Coordinators)
                .Include(x => x.ReportedActivities)
                .Where(x => x.SupplierConnectionId == supplierConnectionId)
                .AsNoTracking()
                .ToListAsync();
        }

        public async Task<ConnectionActivity> GetActivity(int? id)
        {
            return await ctx.ConnectionActivities.FindAsync(id);
        }

        public async Task<ConnectionActivity> AddActivity(ConnectionActivity item)
        {
            ctx.ConnectionActivities.Add(item);

            await ctx.SaveChangesAsync();

            return await ctx.ConnectionActivities.FindAsync(item.Id);
        }

        public async Task<ConnectionActivity> UpdateActivity(ConnectionActivity item)
        {
            ctx.ConnectionActivities.Update(item);

            await ctx.SaveChangesAsync();

            return await ctx.ConnectionActivities.FindAsync(item.Id);
        }

        public async Task DeleteActivity(int? id)
        {
            await ctx.ConnectionActivities.Where(x => x.Id == id).DeleteAsync();
        }

        public List<SupplierActivitiesAggregate> GetTotalReportedActvities(Guid supplierConnectionId, DateTime? start, DateTime? end)
        {

            start = new DateTime(start.Value.Year, start.Value.Month, start.Value.Day, 0, 0, 0);
            end = new DateTime(end.Value.Year, end.Value.Month, end.Value.Day, 23, 59, 59);
            var list = ctx.ReportedActivities
                            .Include(a => a.Activity)
                            .Include(ca => ca.ConnectionActivity)
                            .Where(x => x.SupplierConnectionId == supplierConnectionId && x.Date >= start && x.Date <= end)
                            .AsEnumerable()
                            .GroupBy(x => x.ConnectionActivityId)
                            .Select(group => new SupplierActivitiesAggregate()
                            {
                                ConnectionActivityId = group.Key.Value,
                                ActivityTypeName = group.First().Activity.Name,
                                Total = group.First().ConnectionActivity.UnitQuentity,
                                Assigned = group.Count(x => x.StatusId == (int)ActivityStatus.Assigned),
                                WorkPlansConfirmed = group.Count(x => x.StatusId == (int)ActivityStatus.WorkPlansConfirmed),
                                AdministrationConfirm = group.Count(x => x.StatusId == (int)ActivityStatus.AdminintrationConfirmed || x.StatusId == (int)ActivityStatus.AdminintrationExceptionalConfirmed),
                                Done = group.Count(x => x.IsDone),
                            }).ToList();

            return list;
        }

        public List<SupplierActivitiesAggregate> GetConfirmPendingActivities(Guid supplierConnectionId, DateTime? start, DateTime? end)
        {

            start = new DateTime(start.Value.Year, start.Value.Month, start.Value.Day, 0, 0, 0);
            end = new DateTime(end.Value.Year, end.Value.Month, end.Value.Day, 23, 59, 59);

            var list = ctx.ReportedActivities
                            .Include(a => a.Activity)
                            .Include(ca => ca.ConnectionActivity)
                            .Where(x => x.IsDone && x.StatusId >= (int)ActivityStatus.ApprovalPassed && x.SupplierConnectionId == supplierConnectionId && x.Date >= start && x.Date <= end)
                            .AsEnumerable()
                            .GroupBy(x => x.ConnectionActivityId)
                            .Select(group => new SupplierActivitiesAggregate()
                            {
                                ConnectionActivityId = group.Key.Value,
                                ActivityTypeName = group.First().Activity.Name,
                                Total = group.Count(),
                                PendingFinancialConfirm = group.Count(x => x.StatusId == (int)ActivityStatus.ApprovalPassed),
                                FinancialConfirmed = group.Count(x => x.StatusId == (int)ActivityStatus.AdminintrationConfirmed || x.StatusId == (int)ActivityStatus.AdminintrationExceptionalConfirmed),
                                FinancialRejected = group.Count(x => x.StatusId == (int)ActivityStatus.AdminintrationRejected),
                                Done = group.Count(x => x.IsDone),
                            }).ToList();

            return list;
        }

        public async Task<List<ReportedActivity>> GetPaymentConfirmActivities(Guid supplierConnectionId, int connectionActivityId, DateTime? start, DateTime? end)
        {
            return await ctx.ReportedActivities
                            .Include(m => m.Reporter)
                            .Include(x => x.Activity)
                            .Include(x => x.Status)
                            .Where(x => x.SupplierConnectionId == supplierConnectionId && x.IsDone && x.StatusId >= (int)ActivityStatus.ApprovalPassed && x.ConnectionActivityId == connectionActivityId && x.Date >= start && x.Date <= end)
                            .ToListAsync();
        }

        public List<SupplierActivitiesAggregate> GetStockPendingActivities(int? stockId)
        {

            var list = ctx.ReportedActivities
                            .Include(a => a.Activity)
                            .Include(a => a.ActivityStock)
                            .Include(ca => ca.ConnectionActivity)
                            .Where(x => x.ActivityStockId == stockId)
                            .AsEnumerable()
                            .GroupBy(x => x.ConnectionActivityId)
                            .Select(group => new SupplierActivitiesAggregate()
                            {
                                ConnectionActivityId = group.Key.Value,
                                ActivityTypeName = group.First().Activity.Name,
                                Total = group.Count(),
                                PendingFinancialConfirm = group.Count(x => x.StatusId == (int)ActivityStatus.ApprovalPassed),
                                FinancialConfirmed = group.Count(x => x.StatusId == (int)ActivityStatus.AdminintrationConfirmed || x.StatusId == (int)ActivityStatus.AdminintrationExceptionalConfirmed),
                                FinancialRejected = group.Count(x => x.StatusId == (int)ActivityStatus.AdminintrationRejected),
                                Done = group.Count(x => x.IsDone),
                                TotalBudget = group.Sum(x => x.ConnectionActivity.UnitCost),
                                TotalBudgetConfirmed = group.First().ActivityStock.StatusId != (int)StockStatus.Completed ? null : group.Count(x => x.StatusId == (int)ActivityStatus.AdminintrationConfirmed || x.StatusId == (int)ActivityStatus.AdminintrationExceptionalConfirmed) * group.First().ConnectionActivity.UnitCost
                            }).ToList();

            return list;
        }

        public List<SupplierActivitiesAggregate> GetStockPendingActivitiesAccountant(int? stockId)
        {

            var list = ctx.ReportedActivities
                            .Include(a => a.Activity)
                            .Include(ca => ca.ConnectionActivity)
                            .Where(x => x.ActivityStockId == stockId && x.StatusId != (int)ActivityStatus.AdminintrationRejected)
                            .AsEnumerable()
                            .GroupBy(x => x.ConnectionActivityId)
                            .Select(group => new SupplierActivitiesAggregate()
                            {
                                ConnectionActivityId = group.Key.Value,
                                ActivityTypeName = group.First().Activity.Name,
                                Total = group.Count(),
                                TotalBudget = group.Count() * group.First().ConnectionActivity.UnitCost,
                                FinancialConfirmed = group.Count(x => x.StatusId == (int)ActivityStatus.AdminintrationConfirmed),
                                FinancialExceptionalConfirmed = group.Count(x => x.StatusId == (int)ActivityStatus.AdminintrationExceptionalConfirmed),
                                Done = group.Count(x => x.IsDone),
                            }).ToList();

            return list;
        }

        public async Task<List<ReportedActivity>> GetStockPaymentActivities(int? stockId, int? connectionActivityId)
        {
            return await ctx.ReportedActivities
                            .Include(m => m.Reporter)
                            .Include(x => x.Activity).Include(x=>x.ConnectionActivity)
                            .Include(x => x.Status)
                            .Where(x => x.ActivityStockId == stockId && x.ConnectionActivityId == connectionActivityId)
                            .ToListAsync();
        }

        public async Task<List<ReportedActivity>> GetWorkplanActivities(Guid supplierConnectionId, DateTime? start, DateTime? end, int? status, int? type)
        {
            start = new DateTime(start.Value.Year, start.Value.Month, start.Value.Day, 0, 0, 0);
            end = new DateTime(end.Value.Year, end.Value.Month, end.Value.Day, 23, 59, 59);

            return await ctx.ReportedActivities
                            .Include(m => m.Reporter)
                            .Include(x => x.Activity)
                            .Include(x => x.Status)
                            .Where(x => x.SupplierConnectionId == supplierConnectionId && x.Date >= start && x.Date <= end && (status == null || x.StatusId == status) && (type == null || x.ActivityId == type))
                            .OrderByDescending(x => x.Date)
                            .ToListAsync();
        }

        #endregion

        #region [events]
        public async Task<List<ConnectionPeakEvent>> GetConnectionEvents(Guid? supplierConnectionId)
        {
            return await ctx.ConnectionPeakEvents
               .Include(x => x.PeakEvent)
               .Where(x => x.SupplierConnectionId == supplierConnectionId).AsNoTracking().ToListAsync();
        }

        public async Task<ConnectionPeakEvent> GetPeakEvent(int? id)
        {
            return await ctx.ConnectionPeakEvents.FindAsync(id);
        }

        public async Task<ConnectionPeakEvent> AddPeakEvent(ConnectionPeakEvent item)
        {
            ctx.ConnectionPeakEvents.Add(item);

            await ctx.SaveChangesAsync();

            return await ctx.ConnectionPeakEvents.FindAsync(item.Id);
        }

        public async Task<ConnectionPeakEvent> UpdatePeakEvent(ConnectionPeakEvent item)
        {
            ctx.ConnectionPeakEvents.Update(item);

            await ctx.SaveChangesAsync();

            return await ctx.ConnectionPeakEvents.FindAsync(item.Id);
        }

        public async Task DeletePeakEvent(int? id)
        {
            await ctx.ConnectionPeakEvents.Where(x => x.Id == id).DeleteAsync();
        }
        #endregion

        #region [conditions]

        public async Task<List<ConnectionActivityCondition>> GetConnectionConditionsActivities(int? connectionActivityId)
        {
            return await ctx.ConnectionActivityConditions
                .Include(x => x.ActivityConditionType)
                .Include(x=>x.ConnectionActivity)
                .Where(x => x.ConnectionActivityId == connectionActivityId)
                .AsNoTracking()
                .ToListAsync();
        }

        public async Task<ConnectionActivityCondition> AddConditionActivity(ConnectionActivityCondition item)
        {
            ctx.ConnectionActivityConditions.Add(item);

            await ctx.SaveChangesAsync();

            return await ctx.ConnectionActivityConditions
                            .Include(t => t.ActivityConditionType)
                            .SingleOrDefaultAsync(x => x.Id == item.Id);
        }

        public async Task<ConnectionActivityCondition> UpdateConditionActivity(ConnectionActivityCondition item)
        {
            ctx.ConnectionActivityConditions.Update(item);

            await ctx.SaveChangesAsync();

            return await ctx.ConnectionActivityConditions
                            .Include(t => t.ActivityConditionType)
                            .SingleOrDefaultAsync(x => x.Id == item.Id);
        }

        public async Task DeleteConditionActivity(int? id)
        {
            await ctx.ConnectionActivityConditions.Where(x => x.Id == id).DeleteAsync();
        }

        #endregion


    }
}
