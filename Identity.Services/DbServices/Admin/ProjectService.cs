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
    public class ProjectService
    {
        readonly IdentityContext ctx;
        public ProjectService(IdentityContext ctx)
        {
            this.ctx = ctx;
        }

        #region [Manage methods]
        public async Task<List<Project>> GetProjects()
        {
            return await ctx.Projects
                .Include(x=>x.File)
                .AsNoTracking()
                .ToListAsync();
        }

        public async Task<Project> GetProject(int? id)
        {
            return await ctx.Projects.FindAsync(id);
        }

        public async Task<Project> AddProject(Project item)
        {
            ctx.Projects.Add(item);

            await ctx.SaveChangesAsync();

            return await ctx.Projects.FindAsync(item.Id);
        }

        public async Task<Project> UpdateProject(Project item)
        {
            ctx.Projects.Update(item);

            await ctx.SaveChangesAsync();

            return await ctx.Projects.FindAsync(item.Id);
        }

        public async Task DeleteProject(int? id)
        {
            await ctx.Projects.Where(x => x.Id == id).DeleteAsync();
        }
        #endregion
    }
}
