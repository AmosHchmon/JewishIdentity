using Core.Config;
using Core.Helpers;
using Core.Model;
using Core.Resources;
using Core.Services;
using DataModel;
using DataModel.Entities;
using Microsoft.IdentityModel.Tokens;
using System;
using System.Collections.Generic;
using System.IdentityModel.Tokens.Jwt;
using System.Linq;
using System.Security.Claims;
using System.Text;
using System.Threading.Tasks;

namespace Identity.Services.DbServices.Common
{
    public class AccountService
    {
        readonly IdentityContext ctx;
        readonly EmailHandler emailHandler;
        readonly AuthConfiguration authConfig;
        readonly EmailConfiguration emailConfig;
        readonly ISmsNotificationService smsNotificationService;
        readonly INotificationService notificationService;

        public AccountService(IdentityContext ctx, EmailHandler emailHandler, AuthConfiguration authConfig, EmailConfiguration emailConfig, ISmsNotificationService smsNotificationService = null, INotificationService notificationService = null)
        {
            this.ctx = ctx;
            this.authConfig = authConfig;
            this.emailConfig = emailConfig;
            this.emailHandler = emailHandler;
            this.smsNotificationService = smsNotificationService;
            this.notificationService = notificationService ?? (smsNotificationService as INotificationService);
        }

        public Member VerifyMember(string mail, string otpNumber)
        {
             return ctx.Members.SingleOrDefault(x => x.OtpNumber == otpNumber && x.OtpExpired > DateTime.Now.AddMinutes(-20) && x.Mail == mail && x.IsActive);
        }

        public Member VerifyMemberSmsOtp(string phoneOrIdentifier, string otpNumber)
        {
            if (string.IsNullOrWhiteSpace(phoneOrIdentifier) || string.IsNullOrWhiteSpace(otpNumber))
                return null;

            string normalizedInput = phoneOrIdentifier.Trim().ToLower();

            return ctx.Members.SingleOrDefault(x =>
                x.IsActive &&
                x.OtpNumber == otpNumber.Trim() &&
                x.OtpExpired > DateTime.Now &&
                (x.PhoneNumber == phoneOrIdentifier.Trim() ||
                 (x.Mail != null && x.Mail.ToLower() == normalizedInput) ||
                 (x.UserName != null && x.UserName.ToLower() == normalizedInput)));
        }

        public Member GetMemberById(Guid? id)
        {
            return ctx.Members.Find(id);
        }

        public async Task<Member> CreateOtp(string mail, string userName)
        {
            var member = ctx.Members.SingleOrDefault(x => x.UserName == userName && x.Mail == mail && x.IsActive);

            if (member == null || member.Mail.Trim().ToLower() != mail.Trim().ToLower())
                throw new ApplicationException(UserMessage.ErrorAuth);

            member.OtpNumber = new Random().Next(111111, 999999).ToString();

            member.OtpExpired = DateTime.Now.AddMinutes(20);

            string subject = emailConfig.UserOtp.Subject;
            string body = string.Format(emailConfig.UserOtp.Body, member.OtpNumber);

            //await emailHandler.SendEmailOverGraph(member.Mail, subject, body);

            ctx.Members.Update(member);

            ctx.SaveChanges();

            return member;
        }

        public async Task<Member> CreateSmsOtp(string phoneOrIdentifier, string userName = null)
        {
            var (member, _) = await CreateOtpByChannel(phoneOrIdentifier, OtpChannel.SMS, userName);
            return member;
        }

        public async Task<(Member Member, NotificationResult Result)> CreateOtpByChannel(string recipient, OtpChannel channel, string userName = null)
        {
            if (string.IsNullOrWhiteSpace(recipient))
                throw new ApplicationException("Recipient contact detail (phone or email) is required.");

            string normalizedInput = recipient.Trim().ToLower();

            var member = ctx.Members.FirstOrDefault(x =>
                x.IsActive &&
                ((x.PhoneNumber != null && x.PhoneNumber == recipient.Trim()) ||
                 (x.Mail != null && x.Mail.ToLower() == normalizedInput) ||
                 (x.UserName != null && x.UserName.ToLower() == normalizedInput)));

            if (member == null)
                throw new ApplicationException(UserMessage.ErrorAuth);

            member.OtpNumber = new Random().Next(100000, 999999).ToString();
            member.OtpExpired = DateTime.Now.AddMinutes(20);

            string targetAddress = channel == OtpChannel.Email
                ? (string.IsNullOrWhiteSpace(member.Mail) ? recipient.Trim() : member.Mail)
                : (string.IsNullOrWhiteSpace(member.PhoneNumber) ? recipient.Trim() : member.PhoneNumber);

            NotificationResult result = null;
            bool isDevelopment = string.Equals(
                Environment.GetEnvironmentVariable("ASPNETCORE_ENVIRONMENT"),
                "Development",
                StringComparison.OrdinalIgnoreCase);

            if (isDevelopment)
            {
                result = new NotificationResult
                {
                    IsSuccess = true,
                    StatusCode = 0,
                    StatusDescription = "Development mode - external OTP gateway bypassed.",
                    UserMessage = $"קוד אימות (סביבת פיתוח): {member.OtpNumber}"
                };
            }
            else if (notificationService != null)
            {
                result = await notificationService.SendOtpAsync(targetAddress, member.OtpNumber, channel);
            }
            else if (smsNotificationService != null && channel == OtpChannel.SMS)
            {
                bool success = await smsNotificationService.SendOtpSmsAsync(targetAddress, member.OtpNumber);
                result = new NotificationResult
                {
                    IsSuccess = success,
                    StatusCode = success ? 0 : -1,
                    StatusDescription = success ? "SMS dispatched successfully." : "SMS dispatch failed.",
                    UserMessage = success ? "קוד אימות נשלח ב-SMS" : "שגיאה בשליחת SMS"
                };
            }

            ctx.Members.Update(member);
            ctx.SaveChanges();

            return (member, result);
        }

        public string CreateToken(Member user)
        {
            var secretKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(authConfig.SecurityKey));

            var signinCredentials = new SigningCredentials(secretKey, SecurityAlgorithms.HmacSha256);

            var roles = GetUserRole(user);

            var tokeOptions = new JwtSecurityToken(
                issuer: authConfig.Issuer,
                audience: authConfig.Audience,
                claims: roles.Append(new Claim(ClaimHelper.ClaimId, user.Id.ToString()))
                             .Append(new Claim(ClaimHelper.RoleId, user.MemberTypeId.ToString())),
                expires: DateTime.Now.AddMinutes(authConfig.Expires),
                signingCredentials: signinCredentials
            );

            var Jwtoken = new JwtSecurityTokenHandler().WriteToken(tokeOptions);

            return Jwtoken;
        }

        private List<Claim> GetUserRole(Member member)
        {
            var roles = new HashSet<Claim>();

            if (member.MemberTypeId == null)
                return roles.ToList();

            switch ((MemberType)member.MemberTypeId)
            {
                case MemberType.SystemManager:
                case MemberType.Administration:
                    roles.Add(new Claim(ClaimTypes.Role, Role.RoleAdmin));
                    break;
                case MemberType.ProjectManager:
                    roles.Add(new Claim(ClaimTypes.Role, Role.RoleProjectManager));
                    break;
                case MemberType.Coordinator:
                    roles.Add(new Claim(ClaimTypes.Role, Role.RoleCoordinator));
                    break;
                case MemberType.Inspector:
                    roles.Add(new Claim(ClaimTypes.Role, Role.RoleInspector));
                    break;
                case MemberType.Accountant:
                    roles.Add(new Claim(ClaimTypes.Role, Role.RoleAccountant));
                    break;
                case MemberType.Referent:
                default:
                    throw new IndexOutOfRangeException($"MemberType:{member.MemberTypeId}");
            }

            return roles.ToList();

        }

    }
}
