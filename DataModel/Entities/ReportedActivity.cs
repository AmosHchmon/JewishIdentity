using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using DataModel.Abstract;

namespace DataModel.Entities
{
    public class ReportedActivity : UpdatedEntity
    {
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        [Required]
        public int? Id { get; set; }

        [Required]
        public int? ActivityId { get; set; }

        public int? ActivityStockId { get; set; }

        [Required]
        public int? ConnectionActivityId { get; set; }

        //[Required]
        public string Content { get; set; }

        //[Required]
        public string ContactPhoneNumber { get; set; }

        public string Description { get; set; }

        public double? Latitude { get; set; }
        
        public double? Longitude { get; set; }

        public string MapLocation { get; set; }

        [Required]
        public int? StatusId { get; set; }

        [Required]
        public bool IsDone { get; set; }

        [Required]
        public DateTime? Date { get; set; }

        public string StartTime { get; set; }

        public string EndTime { get; set; }

        public string ConfirmRemarks { get; set; }

        public string RejectRemarks { get; set; }

        public string AccountantRemarks { get; set; }

        [Required]
        public Guid? AssignBy { get; set; }

        public Guid? ReportedBy { get; set; }

        public int? Participants { get; set; }

        public int? ActualParticipants { get; set; }

        [Required]
        public string Location { get; set; }

        public int? CityId { get; set; }

        public int? TargetAudienceId { get; set; }

        public bool IsRepeat { get; set; }

        public bool? IsAccountantValidated { get; set; }

        public bool? IsAccountantConfirmed { get; set; }

        public int? RepeatTypeId { get; set; }

        public int? InspectStatusId { get; set; }

        public string InspectRemarks { get; set; }

        public Guid? InspectedBy { get; set; }
        
        [Required]
        public Guid? SupplierConnectionId { get; set; }

        [ForeignKey(nameof(TargetAudienceId))]
        public virtual ListItem TargetAudience { get; set; }

        [ForeignKey(nameof(InspectStatusId))]
        public virtual ListItem InspectStatus { get; set; }

        [ForeignKey(nameof(RepeatTypeId))]
        public virtual ListItem RepeatType { get; set; }

        [ForeignKey(nameof(StatusId))]
        public virtual ListItem Status { get; set; }

        [ForeignKey(nameof(AssignBy))]
        public virtual Member Assigner { get; set; }

        [ForeignKey(nameof(ReportedBy))]
        public virtual Member Reporter { get; set; }

        [ForeignKey(nameof(InspectedBy))]
        public virtual Member Inspecter { get; set; }

        [ForeignKey(nameof(CityId))]
        public virtual City City { get; set; }

        [ForeignKey(nameof(ActivityId))]
        public virtual Activity Activity { get; set; }

        [ForeignKey(nameof(ConnectionActivityId))]
        public virtual ConnectionActivity ConnectionActivity { get; set; }

        [ForeignKey(nameof(SupplierConnectionId))]
        public virtual SupplierConnection SupplierConnection { get; set; }

        [ForeignKey(nameof(ActivityStockId))]
        public virtual ActivityStock ActivityStock { get; set; }
    }
}
