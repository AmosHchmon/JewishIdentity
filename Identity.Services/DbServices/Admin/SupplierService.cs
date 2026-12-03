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
    public class SupplierService
    {
        readonly IdentityContext ctx;
        public SupplierService(IdentityContext ctx)
        {
            this.ctx = ctx;
        }

        #region [Manage methods]
        public async Task<List<Supplier>> GetSuppliers()
        {
            return await ctx.Suppliers.AsNoTracking().ToListAsync();
        }

        public async Task<Supplier> GetSupplier(int? id)
        {
            return await ctx.Suppliers.FindAsync(id);
        }

        public async Task<Supplier> AddSupplier(Supplier item)
        {
            ctx.Suppliers.Add(item);

            await ctx.SaveChangesAsync();

            return await ctx.Suppliers.FindAsync(item.Id);
        }

        public async Task<Supplier> UpdateSupplier(Supplier item)
        {
            ctx.Suppliers.Update(item);

            await ctx.SaveChangesAsync();

            return await ctx.Suppliers.FindAsync(item.Id);
        }

        public async Task DeleteSupplier(int? id)
        {
            await ctx.Suppliers.Where(x => x.Id == id).DeleteAsync();
        }
        #endregion
    }
}
