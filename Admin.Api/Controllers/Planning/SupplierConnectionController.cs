using Admin.Api.ViewModel;
using Admin.Api.ViewModel.Mobile;
using Admin.Api.ViewModel.QueryParams;
using AutoMapper;
using Core.Helpers;
using Core.Model;
using DataModel.Entities;
using DataModel.QueryEntity;
using Identity.Services.DbServices;
using Identity.Services.DbServices.Plan;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using OfficeOpenXml;
using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.IO;
using System.Linq;
using System.Threading.Tasks;

namespace Admin.Api.Controllers
{
    [Produces("application/json")]
    [Route("[controller]")]
    [ApiController]
    [Authorize(Roles = Role.RoleAdmin)]
    public class SupplierConnectionController : ControllerBase
    {
        private readonly SupplierConnectionService supplierConnectionService;
        private readonly CoordinatorService coordinatorService;
        private readonly ActivityStockService activityStockService;
        private readonly IMapper mapper;
        public SupplierConnectionController(SupplierConnectionService supplierConnectionService, CoordinatorService coordinatorService, ActivityStockService activityStockService, IMapper mapper)
        {
            this.supplierConnectionService = supplierConnectionService;
            this.activityStockService = activityStockService;
            this.coordinatorService = coordinatorService;
            this.mapper = mapper;
        }

        [HttpGet]
        public async Task<ActionResult<List<SupplierConnectionDto>>> GetProjects()
        {
            var list = await supplierConnectionService.GetSupplierConnections();

            return Ok(mapper.Map<List<SupplierConnectionDto>>(list));
        }

        [HttpGet("{id}")]
        [AllowAnonymous]
        public async Task<ActionResult<SupplierConnectionDto>> GetConnection(string id)
        {
            if (string.IsNullOrEmpty(id) || !Guid.TryParse(id, out Guid connectionId))
            {
                return BadRequest();
            }

            var result = await supplierConnectionService.GetSupplierConnection(connectionId);

            return Ok(mapper.Map<SupplierConnectionDto>(result));
        }

        [HttpPost]
        public async Task<ActionResult<SupplierConnectionDto>> AddSupplierConnection(SupplierConnectionDto item)
        {
            if (item == null)
            {
                return BadRequest();
            }

            item.UpdateBy = new Guid(User.ClaimValue(ClaimHelper.ClaimId));

            var result = await supplierConnectionService.AddSupplierConnection(mapper.Map<SupplierConnection>(item));

            return Ok(mapper.Map<SupplierConnectionDto>(result));

        }

        [HttpPut]
        public async Task<ActionResult<SupplierConnectionDto>> UpdateProject(SupplierConnectionDto item)
        {
            if (item == null || item.Id == null)
            {
                return BadRequest();
            }

            item.UpdateBy = new Guid(User.ClaimValue(ClaimHelper.ClaimId));

            var result = await supplierConnectionService.UpdateSupplierConnection(mapper.Map<SupplierConnection>(item));

            return Ok(mapper.Map<SupplierConnectionDto>(result));
        }

        [HttpPut("reported-aggregate")]
        public ActionResult<List<SupplierActivitiesAggregate>> GetTotalReportedActvities(ReportedActivityParams Params)
        {
            if (!Params.EndDate.HasValue || !Params.StartDate.HasValue || string.IsNullOrEmpty(Params.SupplierConnectionId) || !Guid.TryParse(Params.SupplierConnectionId, out Guid supplierConnectionId))
            {
                return BadRequest();
            }

            var list = supplierConnectionService.GetTotalReportedActvities(supplierConnectionId, Params.StartDate, Params.EndDate);

            return Ok(list);
        }


        [HttpPut("activities/pending-confirm")]
        public ActionResult<List<SupplierActivitiesAggregate>> GetConfirmPendingActivities(ReportedActivityParams Params)
        {
            if (!Params.EndDate.HasValue || !Params.StartDate.HasValue || string.IsNullOrEmpty(Params.SupplierConnectionId) || !Guid.TryParse(Params.SupplierConnectionId, out Guid supplierConnectionId))
            {
                return BadRequest();
            }

            var list = supplierConnectionService.GetConfirmPendingActivities(supplierConnectionId, Params.StartDate, Params.EndDate);

            return Ok(list);
        }

        [HttpPut("activities/workplan")]
        public async Task<ActionResult<List<ReportedActivityDto>>> GetWorkplanActivities(ReportedActivityParams Params)
        {
            if (!Params.EndDate.HasValue || !Params.StartDate.HasValue || string.IsNullOrEmpty(Params.SupplierConnectionId) || !Guid.TryParse(Params.SupplierConnectionId, out Guid supplierConnectionId))
            {
                return BadRequest();
            }

            var list = await supplierConnectionService.GetWorkplanActivities(supplierConnectionId, Params.StartDate,Params.EndDate, Params.Status,Params.Type);

            return Ok(mapper.Map<List<ReportedActivityDto>>(list));
        }

        [HttpPut("activities/payment-confirm")]
        public async Task<ActionResult<List<ReportedActivityDto>>> GetPaymentConfirmActivities(ReportedActivityParams Params)
        {
            if (!Params.EndDate.HasValue || !Params.StartDate.HasValue || !int.TryParse(Params.ConnectionActivityId, out int connectionActivityId) || !Guid.TryParse(Params.SupplierConnectionId, out Guid supplierConnectionId))
            {
                return BadRequest();
            }

            var list = await supplierConnectionService.GetPaymentConfirmActivities(supplierConnectionId, connectionActivityId, Params.StartDate, Params.EndDate);

            return Ok(mapper.Map<List<ReportedActivityDto>>(list));
        }

        [HttpPut("activities/reported/change-status")]
        public async Task<ActionResult<ReportedActivityDto>> UpdateReportedActivity(ReportedActivityDto item)
        {
            if (item == null || item.Id == null)
            {
                return BadRequest();
            }

            var memberId = new Guid(User.ClaimValue(ClaimHelper.ClaimId));

            var result = await coordinatorService.UpdateActivity(mapper.Map<ReportedActivity>(item), memberId);

            return Ok(mapper.Map<ReportedActivityDto>(result));

        }

        [HttpPut("activities/activitystock/deatach")]
        public async Task<ActionResult<ReportedActivityDto>> AttachActivityStock(ReportedActivityDto item)
        {
            if (item == null || item.Id == null)
            {
                return BadRequest();
            }

            var memberId = new Guid(User.ClaimValue(ClaimHelper.ClaimId));

            var result = await coordinatorService.AttachActivityStock(mapper.Map<ReportedActivity>(item), memberId);

            return Ok(mapper.Map<ReportedActivityDto>(result));

        }

        [HttpPut("activities/reported/change-status-list")]
        public async Task<ActionResult<ReportedActivityDto>> UpdateListReportedActivity(List<ReportedActivityDto> items)
        {
            if (items == null || items.Count == 0)
            {
                return BadRequest();
            }

            var memberId = new Guid(User.ClaimValue(ClaimHelper.ClaimId));

            foreach (var item in items)
            {
                await coordinatorService.UpdateActivity(mapper.Map<ReportedActivity>(item), memberId);
            }

            return Ok();
        }


        #region [activities && events]

        [HttpGet("activities/{id}")]
        [AllowAnonymous]
        public async Task<ActionResult<List<ConnectionActivityDto>>> GetConnectionActivities(string id)
        {
            if (string.IsNullOrEmpty(id) || !Guid.TryParse(id, out Guid connectionId))
            {
                return BadRequest();
            }

            var result = await supplierConnectionService.GetSupplierConnectionActivities(connectionId);

            return Ok(mapper.Map<List<ConnectionActivityDto>>(result));
        }

        [HttpPost("activities")]
        public async Task<ActionResult<ConnectionActivityDto>> AddActivity(ConnectionActivityDto item)
        {
            if (item == null)
            {
                return BadRequest();
            }

            var result = await supplierConnectionService.AddActivity(mapper.Map<ConnectionActivity>(item));

            return Ok(mapper.Map<ConnectionActivityDto>(result));

        }

        [HttpPut("activities")]
        public async Task<ActionResult<ConnectionActivityDto>> UpdateActivity(ConnectionActivityDto item)
        {
            if (item == null || item.Id == null)
            {
                return BadRequest();
            }

            var result = await supplierConnectionService.UpdateActivity(mapper.Map<ConnectionActivity>(item));

            return Ok(mapper.Map<ConnectionActivityDto>(result));

        }

        [HttpDelete("activities/{id}")]
        public async Task<IActionResult> DeleteActivity(int id)
        {
            await supplierConnectionService.DeleteActivity(id);

            return Ok();
        }

        [HttpGet("events/{id}")]
        [AllowAnonymous]
        public async Task<ActionResult<List<ConnectionPeakEventDto>>> GetConnectionEvents(string id)
        {
            if (string.IsNullOrEmpty(id) || !Guid.TryParse(id, out Guid connectionId))
            {
                return BadRequest();
            }

            var result = await supplierConnectionService.GetConnectionEvents(connectionId);

            return Ok(mapper.Map<List<ConnectionPeakEventDto>>(result));
        }

        [HttpPost("events")]
        public async Task<ActionResult<ConnectionPeakEventDto>> AddPeakEvent(ConnectionPeakEventDto item)
        {
            if (item == null)
            {
                return BadRequest();
            }

            var result = await supplierConnectionService.AddPeakEvent(mapper.Map<ConnectionPeakEvent>(item));

            return Ok(mapper.Map<ConnectionPeakEventDto>(result));

        }

        [HttpPut("events")]
        public async Task<ActionResult<ConnectionPeakEventDto>> UpdatePeakEvent(ConnectionPeakEventDto item)
        {
            if (item == null || item.Id == null)
            {
                return BadRequest();
            }

            var result = await supplierConnectionService.UpdatePeakEvent(mapper.Map<ConnectionPeakEvent>(item));

            return Ok(mapper.Map<ConnectionPeakEventDto>(result));

        }

        [HttpDelete("events/{id}")]
        public async Task<IActionResult> DeletePeakEvent(int id)
        {
            await supplierConnectionService.DeletePeakEvent(id);

            return Ok();
        }

        
        #endregion

        #region [conditions]
        [HttpGet("activity/conditions/{id}")]
        public async Task<ActionResult<List<ConnectionActivityConditionDto>>> GetConnectionConditionsActivities(int? id)
        {
            if (id.Equals(null))
            {
                return BadRequest();
            }

            var result = await supplierConnectionService.GetConnectionConditionsActivities(id);

            return Ok(mapper.Map<List<ConnectionActivityConditionDto>>(result));
        }

        [HttpPost("activity/condition")]
        public async Task<ActionResult<ConnectionActivityConditionDto>> AddConditionActivity(ConnectionActivityConditionDto item)
        {
            if (item == null)
            {
                return BadRequest();
            }

            var result = await supplierConnectionService.AddConditionActivity(mapper.Map<ConnectionActivityCondition>(item));

            return Ok(mapper.Map<ConnectionActivityConditionDto>(result));

        }

        [HttpPut("activity/condition")]
        public async Task<ActionResult<ConnectionActivityConditionDto>> UpdateConditionActivity(ConnectionActivityConditionDto item)
        {
            if (item == null || item.Id == null)
            {
                return BadRequest();
            }

            var result = await supplierConnectionService.UpdateConditionActivity(mapper.Map<ConnectionActivityCondition>(item));

            return Ok(mapper.Map<ConnectionActivityConditionDto>(result));

        }

        [HttpDelete("activity/condition/{id}")]
        public async Task<IActionResult> DeleteConditionActivity(int id)
        {
            await supplierConnectionService.DeleteConditionActivity(id);

            return Ok();
        }
        #endregion

        #region [stocks connection]
        [HttpGet("stocks/{id}")]
        public ActionResult<List<ActivityStockDto>> GetSupplierStocks(string id)
        {
            if (string.IsNullOrEmpty(id) || !Guid.TryParse(id, out Guid connectionId))
            {
                return BadRequest();
            }

            var list = activityStockService.GetSupplierStocks(connectionId, (int)StockStatus.Sended);

            return Ok(mapper.Map<List<ActivityStockDto>>(list));
        }

        [HttpGet("stock/pending-confirm/{id}")]
        public ActionResult<List<SupplierActivitiesAggregate>> GetStockPendingActivities(string id)
        {
            if (string.IsNullOrEmpty(id) || !int.TryParse(id, out int stockId))
            {
                return BadRequest();
            }

            var list = supplierConnectionService.GetStockPendingActivities(stockId);

            return Ok(list);
        }

        [HttpGet("stock/payment-confirm/{id}/{actid}")]
        public async Task<ActionResult<List<ReportedActivityDto>>> GetStockPaymentActivities(string id, string actid)
        {
            if (string.IsNullOrEmpty(id) || !int.TryParse(id, out int stockId) || string.IsNullOrEmpty(actid) || !int.TryParse(actid, out int connectionActivityId))
            {
                return BadRequest();
            }

            var list = await supplierConnectionService.GetStockPaymentActivities(stockId, connectionActivityId);

            return Ok(mapper.Map<List<ReportedActivityDto>>(list));
        }

        [HttpGet("stock/details/{id}")]
        [AllowAnonymous]
        public async Task<ActionResult<ActivityStockDto>> GetStockDetails(string id)
        {
            if (string.IsNullOrEmpty(id) || !int.TryParse(id, out int stockId))
            {
                return BadRequest();
            }

            var list = await activityStockService.GetStockDetails(stockId);

            return Ok(mapper.Map<ActivityStockDto>(list));
        }

        [HttpPut("stock/status")]
        public async Task<ActionResult<ActivityStock>> UpdateStatusStock(ActivityStockDto item)
        {
            if (item == null)
            {
                return BadRequest();
            }

            var stock = await activityStockService.UpdateStatusStock(mapper.Map<ActivityStock>(item));

            return Ok(mapper.Map<ActivityStockDto>(stock));
        }

        #endregion
    }
}
