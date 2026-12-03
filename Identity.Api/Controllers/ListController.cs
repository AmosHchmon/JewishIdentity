using AutoMapper;
using DataModel.Entities;
using Identity.Api.Security;
using Identity.Api.ViewModel;
using Identity.Services.DbServices;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Identity.Api.Controllers
{
    /// <summary>
    /// Read-only reference lists used by IdentityApp (list items and cities).
    /// Access is restricted by the explicit FieldPortalUser policy.
    /// Admin CRUD / admin selection lists remain exclusively in Admin.Api.
    /// </summary>
    [Produces("application/json")]
    [Route("[controller]")]
    [ApiController]
    [Authorize(Policy = Policies.FieldPortalUser)]
    public class ListController : ControllerBase
    {
        private readonly IMapper mapper;
        private readonly ListService listService;

        public ListController(ListService listService, IMapper mapper)
        {
            this.listService = listService;
            this.mapper = mapper;
        }

        [HttpGet("listItem")]
        public async Task<ActionResult<List<ListItemDto>>> GetListItems()
        {
            var list = await listService.GetListItems();

            return Ok(mapper.Map<List<ListItemDto>>(list));
        }

        [HttpGet("cities")]
        public async Task<ActionResult<List<City>>> GetCitiesList()
        {
            var list = await listService.GetCitiesList();

            return Ok(list);
        }
    }
}
