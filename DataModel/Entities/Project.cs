using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DataModel.Entities
{
    public class Project
    {
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        [Required]
        public int? Id { get; set; }

        /// <summary>
        /// מספר מכרז 
        /// </summary>
        [Required]
        public string TenderId { get; set; }

        [Required]
        public string Name { get; set; }

        public string Description { get; set; }

        public DateTime? Date { get; set; }

        public Guid? FileId { get; set; }

        [Required]
        public Guid? UpdateBy { get; set; }

        [ForeignKey(nameof(UpdateBy))]
        public virtual Member UpdatedMember { get; set; }

        [ForeignKey(nameof(FileId))]
        public virtual AppFile File { get; set; }


    }
}
