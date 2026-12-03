using DataModel;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Identity.Services.DbServices
{
    public class AccessPermissionsService
    {
        readonly IdentityContext ctx;
        public AccessPermissionsService(IdentityContext ctx)
        {
            this.ctx = ctx;
        }

        public async Task<List<Guid?>> GetMySuppliersList(Guid? memberId)
        {
            var porjectsIds = await (from sc in ctx.SupplierConnections
                                     where sc.MemberId == memberId
                                     select sc.Id)
                             .Union(from cca in ctx.CoordinatorConnectionActivities
                                    join ca in ctx.ConnectionActivities on cca.ConnectionActivityId equals ca.Id
                                    where cca.MemberId == memberId
                                    select ca.SupplierConnectionId).Distinct().ToListAsync();

            return porjectsIds;
        }

        public async Task<List<int?>> GetMyActivitiesList(Guid? memberId,Guid? SupplierConnectionId)
        {
            var activitiesIds = await (from sc in ctx.SupplierConnections
                                       join ca in ctx.ConnectionActivities on sc.Id equals ca.SupplierConnectionId
                                     where sc.MemberId == memberId && sc.Id == SupplierConnectionId
                                     select ca.Id)
                             .Union(from cca in ctx.CoordinatorConnectionActivities
                                    join ca in ctx.ConnectionActivities on cca.ConnectionActivityId equals ca.Id
                                    where cca.MemberId == memberId && ca.SupplierConnectionId == SupplierConnectionId
                                    select ca.Id).Distinct().ToListAsync();

            return activitiesIds;
        }
    }
}
