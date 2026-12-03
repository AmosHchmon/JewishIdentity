using DataModel;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Identity.Services.DbServices
{
    public class ProjectManagerActivityService
    {
        private readonly IdentityContext ctx;
        public ProjectManagerActivityService(IdentityContext ctx)
        {
            this.ctx = ctx;
        }


    }
}
