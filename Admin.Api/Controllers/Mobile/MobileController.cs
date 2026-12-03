using Admin.Api.ViewModel;
using Admin.Api.ViewModel.Mobile;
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

namespace Admin.Api.Controllers.Mobile
{
    [Route("[controller]")]
    [ApiController]
    [Authorize]
    public class MobileController : ControllerBase
    {
        private readonly IMapper mapper;
        private readonly CoordinatorService coordinatorService;
        private readonly ListService listService;
        private readonly AccessPermissionsService accessPermissionsService;

        public MobileController(CoordinatorService coordinatorService, AccessPermissionsService accessPermissionsService, ListService listService, IMapper mapper)
        {
            this.mapper = mapper;
            this.listService = listService;
            this.coordinatorService = coordinatorService;
            this.accessPermissionsService = accessPermissionsService;
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<ReportedActivityDto>> GetActivityById(string id)
        {
            if (string.IsNullOrEmpty(id) || !int.TryParse(id, out int ReportedActivityId))
            {
                return BadRequest();
            }

            var reportedActivity = await coordinatorService.GetReportedActivityById(ReportedActivityId);

            return Ok(mapper.Map<ReportedActivityDto>(reportedActivity));
        }


        [HttpPost("activities")]
        public async Task<ActionResult<ReportedActivityDto>> AddActivity(ReportedActivityDto item)
        {
            if (item == null)
            {
                return BadRequest();
            }

            item.AssignBy = new Guid(User.ClaimValue(ClaimHelper.ClaimId));

            var result = await coordinatorService.AddActivity(mapper.Map<ReportedActivity>(item));

            return Ok(mapper.Map<ReportedActivityDto>(result));

        }

        [HttpPut("activities")]
        public async Task<ActionResult<ReportedActivityDto>> UpdateActivity(ReportedActivityDto item)
        {
            if (item == null || item.Id == null)
            {
                return BadRequest();
            }

            var memberId = new Guid(User.ClaimValue(ClaimHelper.ClaimId));

            var result = await coordinatorService.UpdateActivity(mapper.Map<ReportedActivity>(item), memberId);

            return Ok(mapper.Map<ReportedActivityDto>(result));

        }

        [HttpPut("activities/done")]
        public async Task<ActionResult<ReportedActivityDto>> DoneActivity(ReportedActivityDto item)
        {
            if (item == null || item.ActualParticipants == null)
            {
                return BadRequest();
            }

            var memberId = new Guid(User.ClaimValue(ClaimHelper.ClaimId));
           
            var result = new ReportedActivity();

            if (item.Id == null)
            {
                item.AssignBy = new Guid(User.ClaimValue(ClaimHelper.ClaimId));

                result = await coordinatorService.AddActivity(mapper.Map<ReportedActivity>(item));
            }
            else
            {
                result = await coordinatorService.UpdateActivity(mapper.Map<ReportedActivity>(item), memberId);
            }

            return Ok(mapper.Map<ReportedActivityDto>(result));

        }

        [HttpPut("activities/verify")]
        public async Task<ActionResult<ReportedActivityDto>> VerifyActivity(ReportedActivityDto item)
        {
            if (item == null || item.ActualParticipants == null)
            {
                return BadRequest();
            }

            var memberId = new Guid(User.ClaimValue(ClaimHelper.ClaimId));

            item.InspectedBy = new Guid(User.ClaimValue(ClaimHelper.ClaimId));

             var  result = await coordinatorService.UpdateActivity(mapper.Map<ReportedActivity>(item), memberId);

            return Ok(mapper.Map<ReportedActivityDto>(result));

        }

        [HttpGet("projects/list")]
        public async Task<ActionResult<List<SupplierConnectionDto>>> GetMyProjects()
        {
            var memberId = new Guid(User.ClaimValue(ClaimHelper.ClaimId));

            var memberType = Convert.ToInt32(User.ClaimValue(ClaimHelper.RoleId));

            List<SupplierConnection> list;
            if (memberType == (int)MemberType.Inspector)
            {
                list = await coordinatorService.GetAllProjects();
            }
            else
            {
                var suppliersIdsACL = await accessPermissionsService.GetMySuppliersList(memberId);

                list = await coordinatorService.GetMyProjects(suppliersIdsACL);
            }

            return Ok(mapper.Map<List<SupplierConnectionDto>>(list));
        }


        [HttpGet("activities/list/{id}")]
        public async Task<ActionResult<List<ConnectionActivityDto>>> GetActivitiesList(string id)
        {
            if (string.IsNullOrEmpty(id) || !Guid.TryParse(id, out Guid supplierConnectionId))
            {
                return BadRequest();
            }

            var memberId = new Guid(User.ClaimValue(ClaimHelper.ClaimId));

            var memberType = Convert.ToInt32(User.ClaimValue(ClaimHelper.RoleId));


            List<ConnectionActivity> list;
            if (memberType == (int)MemberType.Inspector)
            {
                list = await coordinatorService.GetAllActivitiesSuppliers();
            }
            else
            {
                var activitiesIdsACL = await accessPermissionsService.GetMyActivitiesList(memberId, supplierConnectionId);

                list = await coordinatorService.GetMyActivitiesSuppliers(activitiesIdsACL);
            }

            return Ok(mapper.Map<List<ConnectionActivityDto>>(list));
        }

        [HttpGet("activities/reported/{id}")]
        public async Task<ActionResult<List<ReportedActivityDto>>> GetReportedActivities(string id)
        {
            if (string.IsNullOrEmpty(id) || !Guid.TryParse(id, out Guid supplierConnectionId))
            {
                return BadRequest();
            }

            var memberId = new Guid(User.ClaimValue(ClaimHelper.ClaimId));

            var memberType = Convert.ToInt32(User.ClaimValue(ClaimHelper.RoleId));


            List<ReportedActivity> list;
            if (memberType == (int)MemberType.Inspector)
            {
                list = await coordinatorService.GetAllReportedActivities(supplierConnectionId);
            }
            else
            {
                list = await coordinatorService.GetReportedActivities(memberId, supplierConnectionId);
            }

            return Ok(mapper.Map<List<ReportedActivityDto>>(list));
        }

    }
}
