using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Admin.Api.ViewModel
{
    public class ConnectionActivityConditionDto
    {
        public int? Id { get; set; }

        public int? ConnectionActivityId { get; set; }

        public int? Quentity { get; set; }

        public string Remarks { get; set; }

        public int? ActivityConditionTypeId { get; set; }

        public string ActivityConditionTypeDesc { get; set; }
    }
}
