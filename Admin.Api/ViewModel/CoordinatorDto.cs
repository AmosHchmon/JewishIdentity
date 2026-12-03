using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Admin.Api.ViewModel
{
    public class CoordinatorDto
    {
        public string MemberId { get; set; }

        public string FullName { get; set; }

        public string Mail { get; set; }

        public string SupplierConnectionId { get; set; }
    }
}
