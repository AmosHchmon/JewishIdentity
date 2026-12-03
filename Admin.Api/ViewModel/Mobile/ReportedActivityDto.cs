using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Admin.Api.ViewModel.Mobile
{
    public class ReportedActivityDto
    {
        public int? Id { get; set; }

        public int? ConnectionActivityId { get; set; }

        public int? ActivityId { get; set; }

        public int? StatusId { get; set; }
        public int? CityId { get; set; }

        public string Status { get; set; }

        public bool IsDone { get; set; }

        public string Description { get; set; }

        public string Content { get; set; }

        public string ContactPhoneNumber { get; set; }

        public DateTime? Date { get; set; }

        public string StartTime { get; set; }

        public string EndTime { get; set; }

        public string Duration { get; set; }

        public Guid? AssignBy { get; set; }

        public Guid? ReportedBy { get; set; }

        public Guid? InspectedBy { get; set; }

        public int? Participants { get; set; }

        public int? ActualParticipants { get; set; }

        public string ConfirmRemarks { get; set; }

        public string RejectRemarks { get; set; }

        public string AccountantRemarks { get; set; }

        public string InspectRemarks { get; set; }

        public string Location { get; set; }

        public int UnitCost { get; set; }

        public int? TargetAudienceId { get; set; }

        public string SupplierConnectionId { get; set; }

        public bool IsRepeat { get; set; }

        public bool? IsAccountantValidated { get; set; }

        public bool? IsAccountantConfirmed { get; set; }

        public int? RepeatTypeId { get; set; }

        public string ReportedName { get; set; }

        public string StockName { get; set; }

        public string StockId { get; set; }

        public int? InspectStatusId { get; set; }

        public string InspectStatusDesc { get; set; }

        public double? Latitude { get; set; }

        public double? Longitude { get; set; }

        public string MapLocation { get; set; }

        public ActivityDto Activity { get; set; }

        public ConnectionActivityDto ConnectionActivity { get; set; }


    }
}
