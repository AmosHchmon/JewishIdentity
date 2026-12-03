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
    public class ProjectController : ControllerBase
    {
        private readonly ProjectService ProjectService;
        private readonly IMapper mapper;
        public ProjectController(ProjectService ProjectService, IMapper mapper)
        {
            this.ProjectService = ProjectService;
            this.mapper = mapper;
        }

        [HttpGet]
        public async Task<ActionResult<List<ProjectDto>>> GetProjects()
        {
            var list = await ProjectService.GetProjects();

            return Ok(mapper.Map<List<ProjectDto>>(list));
        }

        [HttpPost]
        public async Task<ActionResult<ProjectDto>> AddProject(ProjectDto item)
        {
            if (item == null)
            {
                return BadRequest();
            }

            item.UpdateBy = new Guid(User.ClaimValue(ClaimHelper.ClaimId));

            var result = await ProjectService.AddProject(mapper.Map<Project>(item));

            return Ok(mapper.Map<ProjectDto>(result));

        }

        [HttpPut]
        public async Task<ActionResult<ProjectDto>> UpdateProject(ProjectDto item)
        {
            if (item == null || item.Id == null)
            {
                return BadRequest();
            }

            item.UpdateBy = new Guid(User.ClaimValue(ClaimHelper.ClaimId));

            var result = await ProjectService.UpdateProject(mapper.Map<Project>(item));

            return Ok(mapper.Map<ProjectDto>(result));

        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteProject(int id)
        {
            await ProjectService.DeleteProject(id);

            return Ok();
        }
    }
}
