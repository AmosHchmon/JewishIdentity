using DataModel.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DataModel.QueryEntity
{
    public class ReportedActivityAggregate
    {
        public string AssignerId { get; set; }
        public string AssignerName { get; set; }
        public int Total { get; set; }
        public int Done { get; set; }
        public int ManagerPending { get; set; }
        public int AdministrationConfirm { get; set; }
    }

    public class DoneActivityAggregate
    {
        public string AssignerId { get; set; }
        public string AssignerName { get; set; }
        public int TotalDone { get; set; }
        public int ReadyToSend { get; set; }

        public int ManagerPending { get; set; }
        public int AdministrationConfirm { get; set; }
        public int AdminintrationReject { get; set; }

    }
}
