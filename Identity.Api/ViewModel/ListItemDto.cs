using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Identity.Api.ViewModel
{
    public class ListItemDto
    {
        public int? Id { get; set; }

        public int? Key { get; set; }

        public int? ListTypeId { get; set; }

        public string Text { get; set; }

        public string Description { get; set; }

    }
}

