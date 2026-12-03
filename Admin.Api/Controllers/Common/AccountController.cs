using Admin.Api.ViewModel;
using AutoMapper;
using Core.Helpers;
using Core.Model;
using Core.Services;
using Identity.Services.DbServices.Common;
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
    public class AccountController : ControllerBase
    {
        private readonly AccountService accountService;
        private readonly IMapper mapper;
        public AccountController(AccountService accountService, IMapper mapper)
        {
            this.accountService = accountService;
            this.mapper = mapper;
        }


        [HttpGet("{mail}/{otpnumber}")]
        public ActionResult Login(string mail, string otpnumber)
        {
            var member = accountService.VerifyMember(mail, otpnumber);

            if (member == null)
                return Unauthorized();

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

        [HttpGet("otp/{mail}/{username}")]
        public async Task<ActionResult> CreateOtp(string mail, string username)
        {
            var member = await accountService.CreateOtp(mail, username);

            if (member == null)
                return Unauthorized();

            return Ok(member.OtpNumber);
        }


        [HttpGet("GetIapToken")]
        public ActionResult GetIapToken()
        {
            var value = Request.Headers["x-goog-iap-jwt-assertion"].ToString();

            if (string.IsNullOrEmpty(value))
                return BadRequest(new { error = "Header not found" });

            return Ok(new { token = value });
        }

        [HttpGet("profile")]
        [Authorize]
        public ActionResult<MemberDto> MemberDetails()
        {
            var memberId = new Guid(User.ClaimValue(ClaimHelper.ClaimId));

            var member = accountService.GetMemberById(memberId);

            return Ok(mapper.Map<MemberDto>(member));
        }

        // ==========================================
        // NEW METHODS FOR OTP AUTHENTICATION FLOW
        // ==========================================

        /// <summary>
        /// Method 1: Send OTP - receives phone/email request, generates OTP, and dispatches via API Gateway.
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
        /// GET overload for Send OTP by phone number
        /// </summary>
        [HttpGet("otp/phone/{phoneNumber}")]
        public async Task<ActionResult> SendOtpByPhone(string phoneNumber)
        {
            if (string.IsNullOrWhiteSpace(phoneNumber))
                return BadRequest("Phone number is required.");

            var (member, result) = await accountService.CreateOtpByChannel(phoneNumber, OtpChannel.SMS);

            if (member == null)
                return Unauthorized();

            return Ok(new
            {
                Success = result?.IsSuccess ?? true,
                Message = result?.UserMessage ?? "OTP code dispatched successfully via SMS API Gateway.",
                StatusCode = result?.StatusCode ?? 0,
                StatusDescription = result?.StatusDescription ?? "Success",
                MessageId = result?.MessageId ?? string.Empty
            });
        }

        /// <summary>
        /// Method 2: Verify OTP & Login - verifies submitted OTP code against recipient record and authenticates user.
        /// </summary>
        [HttpPost("verify-otp")]
        public ActionResult VerifyOtpLogin([FromBody] VerifyOtpLoginRequest request)
        {
            string recipient = !string.IsNullOrWhiteSpace(request.PhoneNumber) ? request.PhoneNumber : request.Email;

            if (request == null || string.IsNullOrWhiteSpace(recipient) || string.IsNullOrWhiteSpace(request.OtpNumber))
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

    public class SendOtpRequest
    {
        public string Recipient { get; set; }
        public string PhoneNumber { get; set; }
        public string Email { get; set; }
        public string UserName { get; set; }
        public OtpChannel Channel { get; set; } = OtpChannel.SMS;
    }

    public class VerifyOtpLoginRequest
    {
        public string PhoneNumber { get; set; }
        public string Email { get; set; }
        public string OtpNumber { get; set; }
    }
}
