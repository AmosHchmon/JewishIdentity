using DataModel;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Identity.Services.DbServices
{
    public class FinacialService
    {
        private readonly IdentityContext ctx;
        public FinacialService(IdentityContext ctx)
        {
            this.ctx = ctx;
        }
    }
}
