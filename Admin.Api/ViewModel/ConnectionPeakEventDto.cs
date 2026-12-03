using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Admin.Api.ViewModel
{
    public class ConnectionPeakEventDto
    {
        public int? Id { get; set; }

        public string SupplierConnectionId { get; set; }

        public int? PeakEventId { get; set; }

        public string PeakEventName { get; set; }

        public int? Budget { get; set; }

        //public int? UnitCost { get; set; }

        //public int? UnitQuentity { get; set; }

        //public DateTime? Date { get; set; }

        //public DateTime? StartTime { get; set; }

        //public DateTime? EndTime { get; set; }

        //public int? CoordinatorId { get; set; }

        //public int? Participants { get; set; }

        //public int? ActualParticipants { get; set; }

        //public string Location { get; set; }

        //public int? TargetAudienceId { get; set; }

        public bool IsAdminApprove { get; set; }

        public string Remarks { get; set; }
    }
}
