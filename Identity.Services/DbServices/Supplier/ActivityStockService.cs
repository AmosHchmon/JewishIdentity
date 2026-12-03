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
    public class ActivityStockService
    {
        private readonly IdentityContext ctx;
        public ActivityStockService(IdentityContext ctx)
        {
            this.ctx = ctx;
        }

        public List<ActivityStock> GetActivitiesStock(Guid? supplierConnectionId)
        {
            var stocks = ctx.ActivityStocks
                           .Include(x => x.Status)
                           .Include(f => f.ReportStockFile)
                           .Include(x => x.ReportedActivities).ThenInclude(x => x.ConnectionActivity)
                           .Where(x => x.SupplierConnectionId == supplierConnectionId)
                           .OrderByDescending(x => x.CreatedOn)
                           .ToList();

            return stocks;
        }


        public List<ActivityStock> GetSupplierStocks(Guid? connectionId, int stockStatus)
        {
            var stocks = ctx.ActivityStocks
                           .Include(x => x.Status)
                           .Include(x => x.ReportedActivities).ThenInclude(x => x.ConnectionActivity)
                           .Where(x => x.SupplierConnectionId == connectionId && x.StatusId >= stockStatus)
                           .OrderByDescending(x => x.CreatedOn)
                           .ToList();

            return stocks;
        }

        public List<ActivityStock> GetStocksByStatus(int stockStatus)
        {
            var stocks = ctx.ActivityStocks
                           .Include(x => x.Status)
                           .Include(x => x.SupplierConnection).ThenInclude(x => x.Supplier)
                           .Include(x => x.SupplierConnection).ThenInclude(x => x.Project)
                           .Include(x => x.ReportedActivities.Where(x=> x.StatusId != (int)ActivityStatus.AdminintrationRejected)).ThenInclude(x => x.ConnectionActivity)
                           .Where(x => x.StatusId >= stockStatus)
                           .OrderByDescending(x=>x.CreatedOn)
                           .ToList();

            return stocks;
        }

        public async Task<List<ReportedActivity>> GetStockPaymentActivities(int? stockId, int? connectionActivityId)
        {
            return await ctx.ReportedActivities
                            .Include(m => m.Reporter)
                            .Include(x => x.Activity)
                            .Include(x => x.Status)
                            .Where(x => x.ActivityStockId == stockId && x.ConnectionActivityId == connectionActivityId && x.StatusId != (int)ActivityStatus.AdminintrationRejected)
                            .ToListAsync();
        }

        public async Task<ActivityStock> GetCurrentStock(Guid? supplierConnectionId)
        {
            return await ctx.ActivityStocks.SingleOrDefaultAsync(x => x.SupplierConnectionId == supplierConnectionId && x.StatusId == (int)StockStatus.Ready);
        }

        public async Task<ActivityStock> GetStockDetails(int? stockId)
        {
            return await ctx.ActivityStocks.Include(f => f.ReportStockFile).FirstOrDefaultAsync(x=>x.Id == stockId);
        }

        public async Task SaveActivityStock(ActivityStock item, Guid? supplierConnectionId)
        {
            var stock = await ctx.ActivityStocks.SingleOrDefaultAsync(x => x.SupplierConnectionId == supplierConnectionId && x.StatusId == (int)StockStatus.Ready);

            if (stock == null)
            {
                item.StatusId = (int)StockStatus.Ready;

                item.CreatedOn = DateTime.Now;

                item.SupplierConnectionId = supplierConnectionId;

                ctx.ActivityStocks.Add(item);
            }
            else
            {
                stock.Name = item.Name;

                stock.CreatedOn = DateTime.Now;

                stock.ReportStockFileId = item.ReportStockFileId;

                ctx.ActivityStocks.Update(stock);
            }

            await ctx.SaveChangesAsync();
        }

        public async Task<ActivityStock> UpdateStatusStock(ActivityStock item)
        {
            var stock = await ctx.ActivityStocks.AsTracking().FirstOrDefaultAsync(x => x.Id == item.Id);

            stock.StatusId = item.StatusId;

            stock.SendDate = item.StatusId == (int)StockStatus.Sended ? DateTime.Now : stock.SendDate;

            switch ((StockStatus)item.StatusId)
            {
                case StockStatus.Canceled:
                    await ctx.ReportedActivities.AsTracking().Where(x => x.ActivityStockId == stock.Id).ForEachAsync((x) =>
                    {
                        x.StatusId = (int)ActivityStatus.WorkPlansConfirmed;
                        x.ActivityStockId = null;
                    });
                    break;
                case StockStatus.Sended:
                    await ctx.ReportedActivities.AsTracking().Where(x => x.ActivityStockId == stock.Id).ForEachAsync(x => x.StatusId = (int)ActivityStatus.ApprovalPassed);
                    break;
                case StockStatus.AccountantReview:
                    break;
                case StockStatus.AccountantConfirmed:
                    break;
                case StockStatus.Completed:
                    break;
            }

            await ctx.SaveChangesAsync();

            return await ctx.ActivityStocks
                           .Include(x => x.Status)
                           .Include(x => x.SupplierConnection).ThenInclude(x => x.Supplier)
                           .Include(x => x.SupplierConnection).ThenInclude(x => x.Project)
                           .Include(x => x.ReportedActivities).ThenInclude(x => x.ConnectionActivity)
                           .Include(x => x.ReportedActivities)
                           .FirstOrDefaultAsync(x => x.Id == item.Id);


        }

    }
}
