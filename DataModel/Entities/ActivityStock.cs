using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using DataModel.Abstract;
using System.Text.Json.Serialization;

namespace DataModel.Entities
{
    public class ActivityStock : UpdatedEntity
    {
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        [Required]
        public int? Id { get; set; }

        [Required]
        public Guid? SupplierConnectionId { get; set; }

        public Guid? ReportStockFileId { get; set; }

        [Required]
        public string Name { get; set; }

        [Required]
        public int? StatusId { get; set; }

        public DateTime? SendDate{ get; set; }

        [ForeignKey(nameof(StatusId))]
        public virtual ListItem Status { get; set; }

        [ForeignKey(nameof(SupplierConnectionId))]
        public virtual SupplierConnection SupplierConnection { get; set; }

        [ForeignKey(nameof(ReportStockFileId))]
        public virtual AppFile ReportStockFile { get; set; }

        public virtual IEnumerable<ReportedActivity> ReportedActivities { get; set; }

        #region [unmapping fields]
        [NotMapped]
        public int? TotalActivities { get; set; }
        #endregion
    }
}
