using Core.Model;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text.Json.Serialization;
using System.Threading.Tasks;

namespace Identity.Api.ViewModel
{
    public class SupplierConnectionDto
    {
        public Guid? Id { get; set; }

        public int? SupplierId { get; set; }

        public string SupplierName { get; set; }

        public int? StatusId { get; set; }

        public string Status { get; set; }

        public int? ProjectId { get; set; }

        public string ProjectName { get; set; }

        public DateTime? StartDate { get; set; }

        public DateTime? EndDate { get; set; }

        public decimal? BudgetFrame { get; set; }

        public decimal? PeakEventBudget { get; set; }

        public decimal? AdvertisingMarketingBudget { get; set; }

        public Guid? MemberId { get; set; }

        public List<FileResult> ConnectionFiles { get; set; }

        public string ProjectManagerName { get; set; }

        public int? TotalPeakEvents { get; set; }

        public int? TotalActivities { get; set; }

        [JsonIgnore]
        public Guid? UpdateBy { get; set; }

    }
}

