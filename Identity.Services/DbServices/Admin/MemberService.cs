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
    public class MemberService
    {
        readonly IdentityContext ctx;
        public MemberService(IdentityContext ctx)
        {
            this.ctx = ctx;
        }

        #region [Manage methods]
        public async Task<List<Member>> GetMembers()
        {
            return await ctx.Members.Include(x=>x.MemberType).AsNoTracking().ToListAsync();
        }

        public async Task<Member> GetMember(Guid id)
        {
            return await ctx.Members.FindAsync(id);
        }

        public async Task<Member> GetMemberByEmail(string email)
        {
            return await ctx.Members.SingleOrDefaultAsync(x => x.Mail == email);
        }

        public async Task<Member> AddMember(Member item)
        {
            ctx.Members.Add(item);

            await ctx.SaveChangesAsync();

            return await ctx.Members.FindAsync(item.Id);

        }

        public async Task<Member> UpdateMember(Member item)
        {
            ctx.Members.Update(item);

            await ctx.SaveChangesAsync();

            return await ctx.Members.FindAsync(item.Id);

        }

        public async Task DeleteMember(Guid id)
        {
            await ctx.Members.Where(x => x.Id == id).DeleteAsync();
        }
        #endregion
    }
}
