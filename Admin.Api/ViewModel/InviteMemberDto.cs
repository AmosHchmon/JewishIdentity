using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Admin.Api.ViewModel
{
    public class InviteMemberDto
    {
        public string Id { get; set; }

        public string FullName { get; set; }

        public string UserName { get; set; }

        public string Mail { get; set; }

        public string SupplierConnectionId { get; set; }

        public int? MemberTypeId { get; set; }
    }
}
