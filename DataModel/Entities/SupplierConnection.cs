using DataModel.Abstract;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DataModel.Entities
{
    public class SupplierConnection : UpdatedEntity
    {
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        [Required]
        public Guid? Id { get; set; }

        [Required]
        public int? SupplierId { get; set; }

        [Required]
        public int? StatusId { get; set; }

        [Required]
        public int? ProjectId { get; set; }

        [Required]
        public DateTime? StartDate { get; set; }

        [Required]
        public DateTime? EndDate { get; set; }

        public decimal? BudgetFrame { get; set; }

        public decimal? PeakEventBudget { get; set; }
        
        public decimal? AdvertisingMarketingBudget { get; set; }

        [Required]
        public Guid? MemberId { get; set; }

        [ForeignKey(nameof(MemberId))]
        public virtual Member ProjectManager { get; set; }

        [ForeignKey(nameof(SupplierId))]
        public virtual Supplier Supplier { get; set; }

        [ForeignKey(nameof(ProjectId))]
        public virtual Project Project { get; set; }

        [ForeignKey(nameof(StatusId))]
        public virtual ListItem Status { get; set; }

        public Guid? ConnectionFileId { get; set; }

        [ForeignKey(nameof(ConnectionFileId))]
        public virtual AppFile ConnectionFile { get; set; }

        public virtual IEnumerable<ProjectManager> ProjectManagers { get; set; }

        public virtual IEnumerable<Coordinator> Coordinators { get; set; }

        public virtual IEnumerable<ConnectionPeakEvent> PeakEvents { get; set; }

        public virtual IEnumerable<ConnectionActivity> Activities { get; set; }

        //public virtual IEnumerable<RelDocumentSupplierConnection> DocumentSupplierConnections { get; set; }

    }
}
