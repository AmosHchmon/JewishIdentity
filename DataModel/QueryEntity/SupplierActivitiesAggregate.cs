using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DataModel.QueryEntity
{
    public class SupplierActivitiesAggregate
    {
        public string ActivityTypeName { get; set; }
        public int? ConnectionActivityId { get; set; }
        public int? Total { get; set; }
        public int? TotalBudget { get; set; }
        public int AdministrationConfirm { get; set; }
        public int Assigned { get; set; }
        public int WorkPlansConfirmed { get; set; }
        public int PendingFinancialConfirm{ get; set; }
        public int FinancialConfirmed { get; set; }
        public int FinancialRejected { get; set; }
        public int FinancialExceptionalConfirmed { get; set; }
        public int? TotalBudgetConfirmed { get; set; }
        public int Done { get; set; }
       
    }
}
