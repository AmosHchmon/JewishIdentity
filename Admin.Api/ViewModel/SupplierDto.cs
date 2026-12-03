using System;
using System.Collections.Generic;
using System.Linq;
using System.Text.Json.Serialization;
using System.Threading.Tasks;

namespace Admin.Api.ViewModel
{
    public class SupplierDto
    {
        public int? Id { get; set; }

        public string Name { get; set; }

        public string Description { get; set; }

        public int? SupplierGovId { get; set; }

        public int? ClassificationId { get; set; }

        [JsonIgnore]
        public Guid? UpdateBy { get; set; }
    }
}
