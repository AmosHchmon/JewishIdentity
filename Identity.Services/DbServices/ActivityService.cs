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
    public class ActivityService
    {
        readonly IdentityContext ctx;
        public ActivityService(IdentityContext ctx)
        {
            this.ctx = ctx;
        }

        #region [manage methods]

        public async Task<List<Activity>> GetActivities()
        {
            return await ctx.Activities.AsNoTracking().ToListAsync();
        }

        public async Task<Activity> GetActivity(int? id)
        {
            return await ctx.Activities.FindAsync(id);
        }

        public async Task<Activity> AddActivity(Activity item)
        {
            ctx.Activities.Add(item);

            await ctx.SaveChangesAsync();

            return await ctx.Activities.FindAsync(item.Id);
        }

        public async Task<Activity> UpdateActivity(Activity item)
        {
            ctx.Activities.Update(item);

            await ctx.SaveChangesAsync();

            return await ctx.Activities.FindAsync(item.Id);
        }

        public async Task DeleteActivity(int? id)
        {
            await ctx.Activities.Where(x => x.Id == id).DeleteAsync();
        }

        #endregion

    }
}
