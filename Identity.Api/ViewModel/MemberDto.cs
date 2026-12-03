using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Identity.Api.ViewModel
{
    public class MemberDto
    {
        public Guid? Id { get; set; }

        public string UserName { get; set; }

        public string FullName { get; set; }

        public string Mail { get; set; }

        public string PhoneNumber { get; set; }

        public int? MemberTypeId { get; set; }

        public bool IsActive { get; set; }

        public string MemberTypeDescription { get; set; }
    }
}

