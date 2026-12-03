using DataModel;
using DataModel.Entities;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Z.EntityFramework.Plus;

namespace Identity.Services.DbServices
{
    public class PeakEventService
    {
        readonly IdentityContext ctx;
        public PeakEventService(IdentityContext ctx)
        {
            this.ctx = ctx;
        }

        #region [manage methods]

        public async Task<List<PeakEvent>> GetEvents()
        {
            return await ctx.PeakEvents.AsNoTracking().ToListAsync();
        }

        public async Task<PeakEvent> GetPeakEvent(int? id)
        {
            return await ctx.PeakEvents.FindAsync(id);
        }

        public async Task<PeakEvent> AddPeakEvent(PeakEvent item)
        {
            ctx.PeakEvents.Add(item);

            await ctx.SaveChangesAsync();

            return await ctx.PeakEvents.FindAsync(item.Id);
        }

        public async Task<PeakEvent> UpdatePeakEvent(PeakEvent item)
        {
            ctx.PeakEvents.Update(item);

            await ctx.SaveChangesAsync();

            return await ctx.PeakEvents.FindAsync(item.Id);
        }

        public async Task DeletePeakEvent(int? id)
        {
            await ctx.PeakEvents.Where(x => x.Id == id).DeleteAsync();
        }

        #endregion

    }
}
