using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DataModel.Entities
{
    public class Member
    {
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        [Required]
        public Guid? Id { get; set; }

        [MaxLength(50)]
        public string UserName { get; set; }

        [Required]
        [MaxLength(100)]
        public string FullName { get; set; }

        [Required]
        [MaxLength(50)]
        public string Mail { get; set; }

        [MaxLength(10)]
        public string PhoneNumber { get; set; }

        [MaxLength(6)]
        public string OtpNumber { get; set; }

        public DateTime? OtpExpired { get; set; }

        public bool IsActive { get; set; } = true;

        public int? MemberTypeId { get; set; }

        [ForeignKey(nameof(MemberTypeId))]
        public virtual ListItem MemberType { get; set; }
    }
}
