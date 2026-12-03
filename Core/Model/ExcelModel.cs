using System;
using Core.Helpers;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Core.Model
{
    #region [Plan]
    
    public record ActivityExcel
    {
        [Display]
        [Column("שם הסניף")]
        public string BranchName { get; set; }

        [Display]
        [Column("תאריך")]
        public string Date { get; set; }

        [Display]
        [Column("שעת התחלה")]
        public string StartTime { get; set; }

        [Display]
        [Column("שעת סיום")]
        public string EndTime { get; set; }

        [Display]
        [Column("כתובת")]
        public string Location { get; set; }

        [Display]
        [Column("נושא היחידה")]
        public string ActivityContent { get; set; }

        [Display]
        [Column("סוג היחידה")]
        public string ActivityId { get; set; }

        [Display]
        [Column("שם הפרויקט")]
        public string SupplierConnection { get; set; }

        [Display]
        [Column("שם הרכז")]
        public string CoordinatorName { get; set; }

        [Display]
        [Column("טלפון רכז")]
        public string CoordinatorPhone { get; set; }

        [Display]
        [Column("מייל רכז")]
        public string CoordinatorEmail { get; set; }

        [Display]
        [Column("כמות משתתפים")]
        public string ActualParticipants { get; set; }

        [Display]
        [Column("הערות")]
        public string Remarks { get; set; }
    }

    public class ActivityExcelRecord
    {
        public Guid? SupplierConnectionId { get; set; }
        public int? ConnectionActivityId { get; set; }
        public int? ActivityId { get; set; }
        public int? StatusId { get; set; }
        public Guid? AssignBy { get; set; }
        public Guid? UpdateBy { get; set; }

        public string BranchName { get; set; }
        public DateTime Date { get; set; }
        public TimeSpan StartTime { get; set; }
        public TimeSpan EndTime { get; set; }
        public string Address { get; set; }
        public string UnitTopic { get; set; }
        public string UnitType { get; set; }
        public string ProjectName { get; set; }
        public string CoordinatorName { get; set; }
        public string CoordinatorPhone { get; set; }
        public string CoordinatorEmail { get; set; }
        public int ParticipantCount { get; set; }
        public string Notes { get; set; }
    }


    #endregion
}
