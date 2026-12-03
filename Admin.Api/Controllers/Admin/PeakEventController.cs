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
    public class PeakEventController : ControllerBase
    {
        private readonly PeakEventService PeakEventService;
        private readonly IMapper mapper;
        public PeakEventController(PeakEventService PeakEventService, IMapper mapper)
        {
            this.PeakEventService = PeakEventService;
            this.mapper = mapper;
        }

        [HttpGet]
        public async Task<ActionResult<List<PeakEventDto>>> GetPeakEvents()
        {
            var list = await PeakEventService.GetEvents();

            return Ok(mapper.Map<List<PeakEventDto>>(list));
        }

        [HttpPost]
        public async Task<ActionResult<PeakEventDto>> AddPeakEvent(PeakEventDto item)
        {
            if (item == null)
            {
                return BadRequest();
            }

            item.UpdateBy = new Guid(User.ClaimValue(ClaimHelper.ClaimId));

            var result = await PeakEventService.AddPeakEvent(mapper.Map<PeakEvent>(item));

            return Ok(mapper.Map<PeakEventDto>(result));

        }

        [HttpPut]
        public async Task<ActionResult<PeakEventDto>> UpdatePeakEvent(PeakEventDto item)
        {
            if (item == null || item.Id == null)
            {
                return BadRequest();
            }

            item.UpdateBy = new Guid(User.ClaimValue(ClaimHelper.ClaimId));

            var result = await PeakEventService.UpdatePeakEvent(mapper.Map<PeakEvent>(item));

            return Ok(mapper.Map<PeakEventDto>(result));

        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeletePeakEvent(int id)
        {
            await PeakEventService.DeletePeakEvent(id);

            return Ok();
        }
    }
}
