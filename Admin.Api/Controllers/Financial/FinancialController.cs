using Admin.Api.ViewModel;
using Admin.Api.ViewModel.Mobile;
using AutoMapper;
using Core.Helpers;
using DataModel.Entities;
using DataModel.QueryEntity;
using Identity.Services.DbServices;
using Identity.Services.DbServices.Plan;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Admin.Api.Controllers.Financial
{
    [Produces("application/json")]
    [Route("[controller]")] 
    [ApiController]
    [Authorize(Roles = Role.RoleAccountant + "," + Role.RoleAdmin)]
    public class FinancialController : ControllerBase
    {
        private readonly FinacialService finacialService;
        private readonly ActivityStockService activityStockService;
        private readonly SupplierConnectionService supplierConnectionService;
        private readonly IMapper mapper;


        public FinancialController(FinacialService finacialService, ActivityStockService activityStockService, SupplierConnectionService supplierConnectionService, IMapper mapper)
        {
            this.finacialService = finacialService;
            this.activityStockService = activityStockService;
            this.supplierConnectionService = supplierConnectionService;
            this.mapper = mapper;
        }

        #region stocks
        [HttpGet("stocks")]
        public ActionResult<List<ActivityStockDto>> GetStocks()
        {
            var list = activityStockService.GetStocksByStatus((int)StockStatus.AccountantReview);

            return Ok(mapper.Map<List<ActivityStockDto>>(list));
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

        [HttpGet("stock/details/{id}")]
        public async Task<ActionResult<ActivityStockDto>> GetStockDetails(string id)
        {
            if (string.IsNullOrEmpty(id) || !int.TryParse(id, out int stockId))
            {
                return BadRequest();
            }

            var list = await activityStockService.GetStockDetails(stockId);

            return Ok(mapper.Map<ActivityStockDto>(list));
        }

        [HttpGet("stock/pending-confirm/accountant/{id}")]
        public ActionResult<List<SupplierActivitiesAggregate>> GetStockPendingActivitiesAccountant(string id)
        {
            if (string.IsNullOrEmpty(id) || !int.TryParse(id, out int stockId))
            {
                return BadRequest();
            }

            var list = supplierConnectionService.GetStockPendingActivitiesAccountant(stockId);

            return Ok(list);
        }

        [HttpGet("stock/payment-confirm/{id}/{actid}")]
        public async Task<ActionResult<List<ReportedActivityDto>>> GetStockPaymentActivities(string id, string actid)
        {
            if (string.IsNullOrEmpty(id) || !int.TryParse(id, out int stockId) || string.IsNullOrEmpty(actid) || !int.TryParse(actid, out int connectionActivityId))
            {
                return BadRequest();
            }

            var list = await activityStockService.GetStockPaymentActivities(stockId, connectionActivityId);

            return Ok(mapper.Map<List<ReportedActivityDto>>(list));
        }
        #endregion

    }
}
