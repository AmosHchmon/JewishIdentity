using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Admin.Api.ViewModel.QueryParams
{
    public class ReportedActivityParams
    {
        public string SupplierConnectionId { get; set; }
        public string CoordinatorId { get; set; }
        public string ConnectionActivityId { get; set; }
        public DateTime? StartDate { get; set; }
        public DateTime? EndDate { get; set; }
        public int? Status { get; set; }
        public int? Type { get; set; }
    }
}
