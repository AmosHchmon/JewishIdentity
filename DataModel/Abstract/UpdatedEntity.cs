using DataModel.Entities;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DataModel.Abstract
{
    public abstract class UpdatedEntity
    {
        [Required]
        [Column(Order = 100)]
        public Guid? UpdateBy { get; set; }

        [ForeignKey(nameof(UpdateBy))]
        public virtual Member Member { get; set; }

        [Column(Order = 101)]
        public DateTime? UpdateOn { get; set; }

        [Required]
        [Column(Order = 102)]
        public DateTime? CreatedOn { get; set; }

    }
}
