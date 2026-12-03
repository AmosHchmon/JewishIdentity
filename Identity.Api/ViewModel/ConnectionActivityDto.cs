using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Identity.Api.ViewModel
{
    public class ConnectionActivityDto
    {
        public int? Id { get; set; }

        public string SupplierConnectionId { get; set; }

        public int? ActivityId { get; set; }

        public string ActivityName { get; set; }

        public int? UnitCost { get; set; }

        public int? UnitQuentity { get; set; }
        public int? TotalBudget { get; set; }
        public int? UsedBudget { get; set; }


        public List<string> Coordinators { get; set; }


        public string Remarks { get; set; }

    }
}

