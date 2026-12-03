using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DataModel.Entities
{
    public class AppFile
    {
        [Key]
        [Required]
        public Guid? Id { get; set; } = Guid.NewGuid();

        [Required]
        [MaxLength(100)]
        public string FileName { get; set; }
    }

   
}
