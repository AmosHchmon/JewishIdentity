using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DataModel.Entities
{
    public class CoordinatorConnectionActivity
    {
        [Required]
        public Guid? MemberId { get; set; }

        [Required]
        public int ConnectionActivityId { get; set; }

        [ForeignKey(nameof(MemberId))]
        public virtual Member Member { get; set; }

        [ForeignKey(nameof(ConnectionActivityId))]
        public virtual ConnectionActivity ConnectionActivity { get; set; }

    }
}
