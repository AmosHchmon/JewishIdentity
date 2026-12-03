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
    public class SupplierController : ControllerBase
    {
        private readonly SupplierService SupplierService;
        private readonly IMapper mapper;
        public SupplierController(SupplierService SupplierService, IMapper mapper)
        {
            this.SupplierService = SupplierService;
            this.mapper = mapper;
        }

        [HttpGet]
        public async Task<ActionResult<List<SupplierDto>>> GetSuppliers()
        {
            var list = await SupplierService.GetSuppliers();

            return Ok(mapper.Map<List<SupplierDto>>(list));
        }

        [HttpPost]
        public async Task<ActionResult<SupplierDto>> AddSupplier(SupplierDto item)
        {
            if (item == null)
            {
                return BadRequest();
            }

            item.UpdateBy = new Guid(User.ClaimValue(ClaimHelper.ClaimId));

            var result = await SupplierService.AddSupplier(mapper.Map<Supplier>(item));

            return Ok(mapper.Map<SupplierDto>(result));

        }

        [HttpPut]
        public async Task<ActionResult<SupplierDto>> UpdateSupplier(SupplierDto item)
        {
            if (item == null || item.Id == null)
            {
                return BadRequest();
            }

            item.UpdateBy = new Guid(User.ClaimValue(ClaimHelper.ClaimId));

            var result = await SupplierService.UpdateSupplier(mapper.Map<Supplier>(item));

            return Ok(mapper.Map<SupplierDto>(result));

        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteSupplier(int id)
        {
            await SupplierService.DeleteSupplier(id);

            return Ok();
        }
    }
}
