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

namespace Identity.Services.DbServices
{
    public class ProjectManagerService
    {
        private readonly IdentityContext ctx;
        public ProjectManagerService(IdentityContext ctx)
        {
            this.ctx = ctx;
        }

        public async Task<List<SupplierConnection>> GetManagerProjects(Guid? memberId)
        {
            return await ctx.SupplierConnections.Where(x => x.MemberId == memberId)
                .Include(a => a.Activities).ThenInclude(r => r.ReportedActivities)
                .Include(p => p.Project)
                .Include(x => x.Status)
                .ToListAsync();
        }

        public async Task<List<Coordinator>> GetAllSupplierCoordinators(int? SupplierId)
        {
            var result = await ctx.Suppliers.Include(x => x.SupplierConnections).ThenInclude(c => c.Coordinators).ThenInclude(m => m.Member).FirstAsync(x => x.Id == SupplierId);

            return result.SupplierConnections.SelectMany(x => x.Coordinators).GroupBy(x => x.MemberId).Select(group => group.First()).ToList();
        }

        public async Task AddProjectCoordinator(Coordinator item)
        {
            if (!ctx.Coordinators.Any(x => x.MemberId == item.MemberId && x.SupplierConnectionId == item.SupplierConnectionId))
            {
                ctx.Coordinators.Add(item);

                await ctx.SaveChangesAsync();
            }
        }

        public async Task AssignProjectCoordinators(List<CoordinatorConnectionActivity> list, int connectionActivityId)
        {
            await ctx.CoordinatorConnectionActivities.Where(x => x.ConnectionActivityId == connectionActivityId).DeleteAsync();

            ctx.CoordinatorConnectionActivities.AddRange(list);

            await ctx.SaveChangesAsync();
        }

        public async Task<List<Coordinator>> GetProjectCoordinators(Guid supplierConnectionId)
        {
            return await ctx.Coordinators
                            .Include(m => m.Member)
                            .Where(x => x.SupplierConnectionId == supplierConnectionId)
                            .ToListAsync();
        }

        public async Task<List<ReportedActivity>> GetReportedActivities(Guid supplierConnectionId)
        {
            return await ctx.ReportedActivities
                            .Include(m => m.Reporter)
                            .Include(x => x.Activity)
                            .Include(x => x.Status)
                            .Where(x => x.SupplierConnectionId == supplierConnectionId)
                            .ToListAsync();
        }

        public async Task<List<ReportedActivity>> GetCoordinatorReportedActvities(Guid supplierConnectionId, Guid CoordinatorId, DateTime? start, DateTime? end)
        {
            return await ctx.ReportedActivities
                            .Include(m => m.Reporter)
                            .Include(x => x.Activity)
                            .Include(x => x.Status)
                            .Where(x => x.SupplierConnectionId == supplierConnectionId && x.StatusId <= (int)ActivityStatus.WorkPlansConfirmed && x.AssignBy == CoordinatorId && x.Date >= start && x.Date <= end)
                            .OrderBy(x=>x.StatusId)
                            .ToListAsync();
        }

        public async Task<List<ReportedActivity>> GetCoordinatorDoneActvities(Guid supplierConnectionId, Guid CoordinatorId, DateTime? start, DateTime? end)
        {
            return await ctx.ReportedActivities
                            .Include(m => m.Reporter)
                            .Include(a => a.Activity)
                            .Include(x => x.Status)
                            .Include(s => s.ActivityStock)
                            .Where(x => x.SupplierConnectionId == supplierConnectionId && x.IsDone && x.AssignBy == CoordinatorId && x.Date >= start && x.Date <= end && x.StatusId <= (int)ActivityStatus.ReadyToSend)
                            .ToListAsync();
        }

        public List<ReportedActivityAggregate> GetTotalReportedActvities(Guid supplierConnectionId, DateTime? start, DateTime? end)
        {
            start = new DateTime(start.Value.Year, start.Value.Month, start.Value.Day, 0, 0, 0);
            end = new DateTime(end.Value.Year, end.Value.Month, end.Value.Day, 23, 59, 59);

            return ctx.ReportedActivities
                            .Include(m => m.Assigner)
                            .Include(x => x.Status)
                            .Where(x => x.SupplierConnectionId == supplierConnectionId && x.StatusId <= (int)ActivityStatus.WorkPlansConfirmed && x.Date >= start && x.Date <= end)
                            .AsEnumerable()
                            .GroupBy(x => x.AssignBy)
                            .Select(group => new ReportedActivityAggregate()
                            {
                                AssignerId = group.Key.ToString(),
                                AssignerName = group.First().Assigner.FullName,
                                Total = group.Count(),
                                Done = group.Count(x => x.IsDone),
                                ManagerPending = group.Count(x => x.StatusId == (int)ActivityStatus.Assigned),
                                //AdministrationConfirm = group.Count(x => x.StatusId == (int)ActivityStatus.AdminintrationConfirmed || x.StatusId == (int)ActivityStatus.AdminintrationExceptionalConfirmed),
                            }).ToList();


        }

        public List<DoneActivityAggregate> GetTotalDoneActvities(Guid supplierConnectionId, DateTime? start, DateTime? end)
        {
            start = new DateTime(start.Value.Year, start.Value.Month, start.Value.Day, 0, 0, 0);
            end = new DateTime(end.Value.Year, end.Value.Month, end.Value.Day, 23, 59, 59);
            return ctx.ReportedActivities
                            .Include(m => m.Assigner)
                            .Include(x => x.Status)
                            .Where(x => x.SupplierConnectionId == supplierConnectionId && x.IsDone && x.Date >= start && x.Date <= end && x.StatusId <= (int)ActivityStatus.ReadyToSend)
                            .AsEnumerable()
                            .GroupBy(x => x.AssignBy)
                            .Select(group => new DoneActivityAggregate()
                            {
                                AssignerId = group.Key.ToString(),
                                AssignerName = group.First().Assigner.FullName,
                                TotalDone = group.Count(),
                                ReadyToSend = group.Count(x => x.StatusId == (int)ActivityStatus.ReadyToSend),
                                ManagerPending = group.Count(x => x.StatusId == (int)ActivityStatus.WorkPlansConfirmed),
                                //AdministrationConfirm = group.Count(x => x.StatusId == (int)ActivityStatus.AdminintrationConfirmed || x.StatusId == (int)ActivityStatus.AdminintrationExceptionalConfirmed),
                                //AdminintrationReject = group.Count(x => x.StatusId == (int)ActivityStatus.AdminintrationRejected),
                            }).ToList();


        }

        public void AddActivities(List<ReportedActivity> list)
        {
            ctx.AddRange(list);

            ctx.SaveChanges();  
        }

    }
}
