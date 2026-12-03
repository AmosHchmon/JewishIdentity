using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DataModel.Entities
{
    public class ConnectionPeakEvent
    {
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        [Required]
        public int? Id { get; set; }

        [Required]
        public Guid? SupplierConnectionId { get; set; }

        [Required]
        public int? PeakEventId { get; set; }

        [Required]
        public int? Budget { get; set; }

        public bool IsAdminApprove { get; set; }

        public string Remarks { get; set; }

        [ForeignKey(nameof(PeakEventId))]
        public virtual PeakEvent PeakEvent { get; set; }

        [ForeignKey(nameof(SupplierConnectionId))]
        public virtual SupplierConnection SupplierConnection { get; set; }
    }
}
