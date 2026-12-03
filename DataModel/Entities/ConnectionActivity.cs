using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DataModel.Entities
{
    public class ConnectionActivity
    {
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        [Required]
        public int? Id { get; set; }

        [Required]
        public Guid? SupplierConnectionId { get; set; }

        [Required]
        public int? ActivityId { get; set; }

        [Required]
        public int? UnitCost { get; set; }

        public int? TotalBudget { get; set; }

        public int? UnitQuentity { get; set; }

        public string Remarks { get; set; }

        public virtual IEnumerable<CoordinatorConnectionActivity> Coordinators { get; set; }

        public virtual IEnumerable<ConnectionActivityCondition> ActivityConditions { get; set; }

        public virtual IEnumerable<ReportedActivity> ReportedActivities { get; set; }


        [ForeignKey(nameof(ActivityId))]
        public virtual Activity Activity { get; set; }

        [ForeignKey(nameof(SupplierConnectionId))]
        public virtual SupplierConnection SupplierConnection { get; set; }
    }
}
