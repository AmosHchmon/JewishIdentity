using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DataModel.Entities
{
    public class ConnectionActivityCondition
    {
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        [Required]
        public int? Id { get; set; }

        [Required]
        public int? Quentity { get; set; }

        public string Remarks { get; set; }

        [Required]
        public int? ActivityConditionTypeId { get; set; }

        [Required]
        public int? ConnectionActivityId { get; set; }

        [ForeignKey(nameof(ActivityConditionTypeId))]
        public virtual ListItem ActivityConditionType { get; set; }

        [ForeignKey(nameof(ConnectionActivityId))]
        public virtual ConnectionActivity ConnectionActivity { get; set; }
    }
}
