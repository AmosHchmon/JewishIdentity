using AutoMapper;
using Core.Helpers;
using Core.Services;
using Identity.Api.ViewModel;
using Identity.Services.DbServices.Common;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Threading.Tasks;

namespace Identity.Api.Controllers
{
    /// <summary>
    /// OTP authentication endpoints consumed by IdentityApp.
    /// Only the endpoints actually used by IdentityApp are exposed (send-otp, verify-otp, profile).
    /// The legacy GET login / GET otp (which returns the OTP in the response) / GET otp/phone
    /// endpoints of Admin.Api are intentionally NOT migrated: IdentityApp does not call them.
    /// Behavior of the migrated endpoints is identical to Admin.Api.
    /// </summary>
    [Route("[controller]")]
    [ApiController]
    public class AccountController : ControllerBase
    {
        private readonly AccountService accountService;
        private readonly IMapper mapper;

        public AccountController(AccountService accountService, IMapper mapper)
        {
            this.accountService = accountService;
            this.mapper = mapper;
        }

        [HttpGet("profile")]
        [Authorize]
        public ActionResult<MemberDto> MemberDetails()
        {
            var memberId = new Guid(User.ClaimValue(ClaimHelper.ClaimId));

            var member = accountService.GetMemberById(memberId);

            return Ok(mapper.Map<MemberDto>(member));
        }

        /// <summary>
        /// Send OTP - receives phone/email request, generates OTP, and dispatches via API Gateway.
        /// </summary>
        [HttpPost("send-otp")]
        public async Task<ActionResult> SendOtp([FromBody] SendOtpRequest request)
        {
            if (request == null)
                return BadRequest("Invalid OTP dispatch request.");

            string recipient = !string.IsNullOrWhiteSpace(request.Recipient)
                ? request.Recipient
                : (!string.IsNullOrWhiteSpace(request.PhoneNumber) ? request.PhoneNumber : request.Email);

            if (string.IsNullOrWhiteSpace(recipient))
                return BadRequest("Recipient phone number or email address is required.");

            var (member, result) = await accountService.CreateOtpByChannel(recipient, request.Channel, request.UserName);

            if (member == null)
                return Unauthorized();

            bool isSuccess = result?.IsSuccess ?? true;
            string message = result?.UserMessage ?? "OTP code dispatched successfully.";

            return Ok(new
            {
                Success = isSuccess,
                Message = message,
                StatusCode = result?.StatusCode ?? 0,
                StatusDescription = result?.StatusDescription ?? "Success",
                MessageId = result?.MessageId ?? string.Empty
            });
        }

        /// <summary>
        /// Verify OTP and login - verifies submitted OTP code against recipient record and issues the JWT.
        /// </summary>
        [HttpPost("verify-otp")]
        public ActionResult VerifyOtpLogin([FromBody] VerifyOtpLoginRequest request)
        {
            if (request == null)
                return BadRequest("Recipient contact detail and OTP code are required.");

            string recipient = !string.IsNullOrWhiteSpace(request.PhoneNumber) ? request.PhoneNumber : request.Email;

            if (string.IsNullOrWhiteSpace(recipient) || string.IsNullOrWhiteSpace(request.OtpNumber))
                return BadRequest("Recipient contact detail and OTP code are required.");

            var member = accountService.VerifyMemberSmsOtp(recipient, request.OtpNumber);

            if (member == null)
                return Unauthorized(new { Success = false, Message = "Invalid or expired OTP code." });

            var token = accountService.CreateToken(member);

            return Ok(new
            {
                Token = token,
                Member = new MemberDto()
                {
                    FullName = member.FullName,
                    MemberTypeId = member.MemberTypeId,
                    IsActive = member.IsActive,
                    PhoneNumber = member.PhoneNumber
                }
            });
        }
    }
}
