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
    public class MemberController : ControllerBase
    {
        private readonly MemberService memberService;
        private readonly IMapper mapper;
        public MemberController(MemberService memberService,IMapper mapper)
        {
            this.memberService = memberService;
            this.mapper = mapper;
        }

        [HttpGet]
        public async Task<ActionResult<List<MemberDto>>> GetMembers()
        {
            var list = await memberService.GetMembers();

            return Ok(mapper.Map<List<MemberDto>>(list));
        }

        [HttpPost]
        public async Task<ActionResult<MemberDto>> AddMember(MemberDto item)
        {
            if (item == null)
            {
                return BadRequest();
            }

            var result = await memberService.AddMember(mapper.Map<Member>(item));

            return Ok(mapper.Map<MemberDto>(result));

        }

        [HttpPut]
        public async Task<ActionResult<MemberDto>> UpdateMember(MemberDto item)
        {
            if (item == null || item.Id == null)
            {
                return BadRequest();
            }

            var result = await memberService.UpdateMember(mapper.Map<Member>(item));

            return Ok(mapper.Map<MemberDto>(result));

        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteMember(string id)
        {
            var memberId = new Guid(id);

            await memberService.DeleteMember(memberId);

            return Ok();
        }
    }
}


