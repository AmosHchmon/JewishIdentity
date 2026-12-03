using Core.Helpers;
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
    public class ListService
    {
        readonly IdentityContext ctx;
        public ListService(IdentityContext ctx)
        {
            this.ctx = ctx;
        }

        #region [ListItem Methods]
        public async Task<List<ListItem>> GetListItems()
        {
            return await ctx.ListItems.OrderBy(x => x.Text).ToListAsync();
        }

        public async Task<ListItem> AddListItem(ListItem item)
        {
            await ctx.ListItems.AddAsync(item);

            await ctx.SaveChangesAsync();

            return item;
        }

        public async Task<ListItem> UpdateListItem(ListItem item)
        {
            ctx.ListItems.Update(item);

            await ctx.SaveChangesAsync();

            return item;
        }

        public async Task DeleteListItem(int id)
        {
            await ctx.ListItems.Where(x => x.Key == id).DeleteAsync();
        }
        #endregion

        #region [listType Methods]
        public async Task<List<ListType>> GetListType()
        {
            return await ctx.ListTypes.ToListAsync();
        }

        public async Task<ListType> AddListType(ListType item)
        {
            var lastListType = ctx.ListTypes.Max(x => x.Id);

            item.Id = lastListType == null ? 1000 : lastListType + 1000;

            ctx.ListTypes.Add(item);

            await ctx.SaveChangesAsync();

            return item;
        }

        public async Task<ListType> UpdateListType(ListType item)
        {
            ctx.ListTypes.Update(item);

            await ctx.SaveChangesAsync();

            return item;
        }

        public async Task DeleteListType(int id)
        {
            ctx.ListItems.Where(x => x.ListTypeId == id).Delete();

            ctx.ListTypes.Where(x => x.Id == id).Delete();

            await ctx.SaveChangesAsync();
        }
        #endregion

        #region [Otherlist Methods]
        public async Task<List<Project>> GetProjectsList()
        {
            return await ctx.Projects.ToListAsync();
        }

        public async Task<List<Supplier>> GetSupplierList()
        {
            return await ctx.Suppliers.ToListAsync();
        }

        public async Task<List<Member>> GetProjectManagerList()
        {
            return await ctx.Members.Where(x=>x.MemberTypeId == (int)MemberType.ProjectManager || x.MemberTypeId == (int)MemberType.SystemManager && x.IsActive).ToListAsync();
        }

        public async Task<List<City>> GetCitiesList()
        {
            return await ctx.Cities.ToListAsync();
        }

        public async Task<List<Activity>> GetActivitiesList()
        {
            return await ctx.Activities.ToListAsync();
        }

        public async Task<List<PeakEvent>> GetPeakEventList()
        {
            return await ctx.PeakEvents.ToListAsync();
        }
        #endregion
    }
}
