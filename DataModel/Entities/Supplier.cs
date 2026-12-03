using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DataModel.Entities
{
    public class Supplier
    {
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        [Required]
        public int? Id { get; set; }

        [Required]
        public string Name { get; set; }

        public string Description { get; set; }

        [Required]
        public string SupplierGovId { get; set; }

        public int? ClassificationId { get; set; }

        [Required]
        public Guid? UpdateBy { get; set; }

        [ForeignKey(nameof(UpdateBy))]
        public virtual Member UpdatedMember { get; set; }

        [ForeignKey(nameof(ClassificationId))]
        public virtual ListItem Classification { get; set; }

        public virtual IEnumerable<SupplierConnection> SupplierConnections { get; set; }


    }
}
