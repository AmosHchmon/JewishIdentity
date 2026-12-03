using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DataModel.Entities
{
    public class ProjectManager
    {
        [Required]
        public Guid? MemberId { get; set; }

        [Required]
        public Guid? SupplierConnectionId { get; set; }

        [ForeignKey(nameof(MemberId))]
        public virtual Member Member { get; set; }

        [Required]
        public Guid? UpdateBy { get; set; }

        [ForeignKey(nameof(UpdateBy))]
        public virtual Member UpdatedMember { get; set; }

        [ForeignKey(nameof(SupplierConnectionId))]
        public virtual SupplierConnection SupplierConnection { get; set; }
    }
}
