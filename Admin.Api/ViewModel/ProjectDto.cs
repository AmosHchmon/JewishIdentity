using Core.Model;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text.Json.Serialization;
using System.Threading.Tasks;

namespace Admin.Api.ViewModel
{
    public class ProjectDto
    {
        public int? Id { get; set; }

        public string TenderId { get; set; }

        public string Name { get; set; }

        public string Description { get; set; }

        public DateTime? Date { get; set; }

        public Guid? FileId { get; set; }

        public List<FileResult> Files { get; set; }

        [JsonIgnore]
        public Guid? UpdateBy { get; set; }

    }
}
