using Admin.Api.ViewModel;
using AutoMapper;
using Core.Helpers;
using DataModel.Entities;
using Identity.Services.DbServices;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Admin.Api.Controllers
{
    [Produces("application/json")]
    [Route("[controller]")]
    [ApiController]
    [Authorize(Roles = Role.RoleAdmin)]
    public class ListController : ControllerBase
    {
        private readonly IMapper mapper;
        private readonly ListService listService;
        private readonly ProjectService projectService;

        public ListController(ListService listService, ProjectService projectService, IMapper mapper)
        {
            this.listService = listService;
            this.projectService = projectService;
            this.mapper = mapper;
        }

        [HttpGet("listItem")]
        public async Task<ActionResult<List<ListItemDto>>> GetListItems()
        {
            var list = await listService.GetListItems();

            return Ok(mapper.Map<List<ListItemDto>>(list));
        }

        [HttpPost("listItem")]
        public async Task<ActionResult<List<ListItemDto>>> AddListItem(ListItemDto item)
        {
            if (item == null)
            {
                return BadRequest();
            }

            var result = await listService.AddListItem(mapper.Map<ListItem>(item));

            return Ok(mapper.Map<ListItemDto>(result));

        }

        [HttpPut("listItem")]
        public async Task<ActionResult<ListItemDto>> UpdateListItem(ListItemDto item)
        {
            if (item == null || item.Key == null)
            {
                return BadRequest();
            }

            var result = await listService.UpdateListItem(mapper.Map<ListItem>(item));

            return Ok(mapper.Map<ListItemDto>(result));
        }

        [HttpDelete("listItem/{id}")]
        public async Task<IActionResult> DeleteListItem(int id)
        {
            await listService.DeleteListItem(id);

            return Ok();
        }

        [HttpGet("listType")]
        public async Task<ActionResult<List<ListTypeDto>>> GetListType()
        {
            var list = await listService.GetListType();

            return Ok(mapper.Map<List<ListTypeDto>>(list));
        }

        [HttpPost("listType")]
        public async Task<ActionResult<ListTypeDto>> AddListType(ListTypeDto item)
        {
            if (item == null)
            {
                return BadRequest();
            }

            var result = await listService.AddListType(mapper.Map<ListType>(item));

            return Ok(mapper.Map<ListTypeDto>(result));

        }

        [HttpPut("listType")]
        public async Task<ActionResult<ListTypeDto>> UpdateListType(ListTypeDto item)
        {
            if (item == null || item.Id == null)
            {
                return BadRequest();
            }

            var result = await listService.UpdateListType(mapper.Map<ListType>(item));

            return Ok(mapper.Map<ListTypeDto>(result));

        }

        [HttpDelete("listType/{id}")]
        public async Task<IActionResult> DeleteListType(int id)
        {
            await listService.DeleteListType(id);

            return Ok();
        }

        #region [select list]

        [HttpGet("projects")]
        public async Task<ActionResult<List<ProjectDto>>> GetProjectList()
        {
            var list = await listService.GetProjectsList();

            return Ok(mapper.Map<List<ProjectDto>>(list));
        }


        [HttpGet("suppliers")]
        public async Task<ActionResult<List<SupplierDto>>> GetSupplierList()
        {
            var list = await listService.GetSupplierList();

            return Ok(mapper.Map<List<SupplierDto>>(list));
        }

        [HttpGet("managers")]
        public async Task<ActionResult<List<MemberDto>>> GetProjectManagerList()
        {
            var list = await listService.GetProjectManagerList();

            return Ok(mapper.Map<List<MemberDto>>(list));
        }

        [HttpGet("cities")]
        public async Task<ActionResult<List<City>>> GetCitiesList()
        {
            var list = await listService.GetCitiesList();

            return Ok(list);
        }


        [HttpGet("activities")]
        public async Task<ActionResult<List<ActivityDto>>> GetActivitiesList()
        {
            var list = await listService.GetActivitiesList();

            return Ok(mapper.Map<List<ActivityDto>>(list));
        }

        [HttpGet("events")]
        public async Task<ActionResult<List<PeakEventDto>>> GetPeakEventList()
        {
            var list = await listService.GetPeakEventList();

            return Ok(mapper.Map<List<PeakEventDto>>(list));
        }
        #endregion
    }
}
