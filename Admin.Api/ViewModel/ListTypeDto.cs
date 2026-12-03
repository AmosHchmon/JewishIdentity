using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Admin.Api.ViewModel
{
    public class ListTypeDto
    {
        public int? Id { get; set; }

        public string Text { get; set; }

        public bool IsValid { get; set; } = true;
    }
}
