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
    [Route("[controller]")]
    [ApiController]
    [Authorize(Roles = Role.RoleAdmin)]
    public class ActivityController : ControllerBase
    {
        private readonly ActivityService activityService;
        private readonly IMapper mapper;
        public ActivityController(ActivityService activityService, IMapper mapper)
        {
            this.activityService = activityService;
            this.mapper = mapper;
        }

        [HttpGet]
        public async Task<ActionResult<List<ActivityDto>>> GetActivitys()
        {
            var list = await activityService.GetActivities();

            return Ok(mapper.Map<List<ActivityDto>>(list));
        }

        [HttpPost]
        public async Task<ActionResult<ActivityDto>> AddActivity(ActivityDto item)
        {
            if (item == null)
            {
                return BadRequest();
            }

            item.UpdateBy = new Guid(User.ClaimValue(ClaimHelper.ClaimId));

            var result = await activityService.AddActivity(mapper.Map<Activity>(item));

            return Ok(mapper.Map<ActivityDto>(result));

        }

        [HttpPut]
        public async Task<ActionResult<ActivityDto>> UpdateActivity(ActivityDto item)
        {
            if (item == null || item.Id == null)
            {
                return BadRequest();
            }

            item.UpdateBy = new Guid(User.ClaimValue(ClaimHelper.ClaimId));

            var result = await activityService.UpdateActivity(mapper.Map<Activity>(item));

            return Ok(mapper.Map<ActivityDto>(result));

        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteActivity(int id)
        {
            await activityService.DeleteActivity(id);

            return Ok();
        }
    }
}
