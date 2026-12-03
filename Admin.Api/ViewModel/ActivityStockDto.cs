using Core.Model;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text.Json.Serialization;
using System.Threading.Tasks;

namespace Admin.Api.ViewModel
{
    public class ActivityStockDto
    {
        public int? Id { get; set; }

        public string Name { get; set; }

        public string SupplierName { get; set; }

        public string SupplierConnectionId { get; set; }

        public string ProjectName { get; set; }

        public int? StatusId { get; set; }

        public string Status { get; set; }

        public int? TotalActivities { get; set; }

        public int? TotalSendActivities { get; set; }

        public int? TotalBudget { get; set; }

        public int? TotalBudgetConfirmed { get; set; }

        public List<FileResult> Files { get; set; }

        public bool? IsAllAccountantConfirmed { get; set; }
        
        public bool? IsAllAdministrationConfirmed { get; set; }

        public DateTime? SendDate { get; set; }

        [JsonIgnore]
        public Guid? UpdateBy { get; set; }
    }
}
