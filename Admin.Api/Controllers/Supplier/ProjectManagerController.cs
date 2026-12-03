using Admin.Api.Helpers;
using Admin.Api.ViewModel;
using Admin.Api.ViewModel.Mobile;
using Admin.Api.ViewModel.QueryParams;
using AutoMapper;
using Core.Config;
using Core.Helpers;
using Core.Model;
using Core.Services;
using DataModel.Entities;
using DataModel.QueryEntity;
using Identity.Services.DbServices;
using Identity.Services.DbServices.Common;
using Identity.Services.DbServices.Plan;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using OfficeOpenXml;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Threading.Tasks;
using static Microsoft.EntityFrameworkCore.DbLoggerCategory;

namespace Admin.Api.Controllers
{
    [Produces("application/json")]
    [Route("[controller]")]
    [ApiController]
    [Authorize(Roles = Role.RoleAdmin + "," + Role.RoleProjectManager)]
    public class ProjectManagerController : ControllerBase
    {
        private readonly SupplierConnectionService supplierConnectionService;
        private readonly ActivityStockService activityStockService;
        private readonly CoordinatorService coordinatorService;
        private readonly ProjectManagerService projectManagerService;
        private readonly MemberService memberService;
        private readonly INotificationService notificationService;
        private readonly EmailConfiguration emailConfig;

        private readonly IMapper mapper;
        public ProjectManagerController(
            IMapper mapper,
            CoordinatorService coordinatorService,
            ActivityStockService activityStockService,
            ProjectManagerService projectManagerService,
            SupplierConnectionService supplierConnectionService,
            MemberService memberService,
            INotificationService notificationService = null,
            EmailConfiguration emailConfig = null)
        {
            this.projectManagerService = projectManagerService;
            this.activityStockService = activityStockService;
            this.supplierConnectionService = supplierConnectionService;
            this.coordinatorService = coordinatorService;
            this.memberService = memberService;
            this.notificationService = notificationService;
            this.emailConfig = emailConfig;
            this.mapper = mapper;
        }

        [HttpGet]
        public async Task<ActionResult<List<SupplierConnectionDto>>> GetProjects()
        {
            var memberId = new Guid(User.ClaimValue(ClaimHelper.ClaimId));

            var list = await projectManagerService.GetManagerProjects(memberId);

            return Ok(mapper.Map<List<SupplierConnectionDto>>(list));
        }

        #region [coordinator]
        [HttpGet("coordinators/project/{id}")]
        public async Task<ActionResult<List<CoordinatorDto>>> GetProjectCoordinators(string id)
        {
            if (string.IsNullOrEmpty(id) || !Guid.TryParse(id, out Guid supplierConnectionId))
            {
                return BadRequest();
            }

            var list = await projectManagerService.GetProjectCoordinators(supplierConnectionId);

            return Ok(mapper.Map<List<CoordinatorDto>>(list));
        }

        [HttpGet("coordinator/{id}")]
        public async Task<ActionResult<MemberDto>> GetCoordinatorDetails(string id)
        {
            if (string.IsNullOrEmpty(id) || !Guid.TryParse(id, out Guid coordinatorId))
            {
                return BadRequest();
            }

            var item = await memberService.GetMember(coordinatorId);

            return Ok(mapper.Map<MemberDto>(item));
        }

        [HttpGet("coordinators/all/{id}")]
        public async Task<ActionResult<List<CoordinatorDto>>> GetAllCoordinators(string id)
        {
            if (string.IsNullOrEmpty(id) || !Guid.TryParse(id, out Guid connectionId))
            {
                return BadRequest();
            }

            var supplierConnection = await supplierConnectionService.GetSupplierConnection(connectionId);

            var list = await projectManagerService.GetAllSupplierCoordinators(supplierConnection.SupplierId);

            return Ok(mapper.Map<List<CoordinatorDto>>(list));
        }

        [HttpPut("coordinator/assign/{id}")]
        public async Task<ActionResult> AssignCoordinator(List<string> list, int id)
        {
            var coordinatorsList = list.Select(x => new CoordinatorConnectionActivity() { MemberId = new Guid(x), ConnectionActivityId = id }).ToList();

            await projectManagerService.AssignProjectCoordinators(coordinatorsList, id);

            return Ok();

        }

        [HttpPut("coordinator/attach")]
        public async Task<ActionResult> AttachCoordinatorToProject(InviteMemberDto item)
        {
            if (item == null || item.Id == null || !Guid.TryParse(item.Id, out Guid memberId) || !Guid.TryParse(item.SupplierConnectionId, out Guid connectionId))
            {
                return BadRequest();
            }

            var member = await memberService.GetMember(memberId);

            var coordinator = new Coordinator { MemberId = memberId, SupplierConnectionId = connectionId };

            await projectManagerService.AddProjectCoordinator(coordinator);

            var supplierConnection = await supplierConnectionService.GetSupplierConnection(connectionId);

            if (member != null && supplierConnection != null)
            {
                await SendCoordinatorInvitationEmail(member.FullName, member.Mail, supplierConnection.Project?.Name, supplierConnection.ProjectManager?.FullName);
            }

            return Ok();

        }

        [HttpPut("coordinator/invite")]
        public async Task<ActionResult> AddCoordinator(InviteMemberDto item)
        {
            if (item == null || item.Mail == null || !Guid.TryParse(item.SupplierConnectionId, out Guid connectionId))
            {
                return BadRequest();
            }

            var member = await memberService.GetMemberByEmail(item.Mail);


            if (member == null)
            {
                item.MemberTypeId = (int)MemberType.Coordinator;
                member = await memberService.AddMember(mapper.Map<Member>(item));
            }
            else if (member.MemberTypeId == null)
            {
                member.MemberTypeId = (int)MemberType.Coordinator;
                await memberService.UpdateMember(member);
            }

            var coordinator = new Coordinator { MemberId = member.Id, SupplierConnectionId = connectionId };

            await projectManagerService.AddProjectCoordinator(coordinator);

            var supplierConnection = await supplierConnectionService.GetSupplierConnection(connectionId);

            if (supplierConnection != null)
            {
                string coordinatorName = member?.FullName ?? item.FullName;
                string recipientEmail = member?.Mail ?? item.Mail;
                await SendCoordinatorInvitationEmail(coordinatorName, recipientEmail, supplierConnection.Project?.Name, supplierConnection.ProjectManager?.FullName);
            }

            return Ok();

        }

        #endregion

        #region [activities]
        [HttpGet("project/activities/{id}")]
        public async Task<ActionResult<List<ReportedActivityDto>>> GetReportedActivities(string id)
        {
            if (string.IsNullOrEmpty(id) || !Guid.TryParse(id, out Guid supplierConnectionId))
            {
                return BadRequest();
            }

            var list = await projectManagerService.GetReportedActivities(supplierConnectionId);

            return Ok(mapper.Map<List<ReportedActivityDto>>(list));
        }

        [HttpPut("project/coordinator/activities")]
        public async Task<ActionResult<List<ReportedActivityDto>>> GetCoordinatorReportedActvities(ReportedActivityParams Params)
        {
            if (!Params.EndDate.HasValue || !Params.StartDate.HasValue || string.IsNullOrEmpty(Params.SupplierConnectionId) || !Guid.TryParse(Params.SupplierConnectionId, out Guid supplierConnectionId) || string.IsNullOrEmpty(Params.CoordinatorId) || !Guid.TryParse(Params.CoordinatorId, out Guid coordinatorId))
            {
                return BadRequest();
            }

            var list = await projectManagerService.GetCoordinatorReportedActvities(supplierConnectionId,coordinatorId, Params.StartDate, Params.EndDate);

            return Ok(mapper.Map<List<ReportedActivityDto>>(list));
        }

        [HttpPut("project/coordinator/activities/done")]
        public async Task<ActionResult<List<ReportedActivityDto>>> GetCoordinatorDoneActvities(ReportedActivityParams Params)
        {
            if (!Params.EndDate.HasValue || !Params.StartDate.HasValue || string.IsNullOrEmpty(Params.SupplierConnectionId) || !Guid.TryParse(Params.SupplierConnectionId, out Guid supplierConnectionId) || string.IsNullOrEmpty(Params.CoordinatorId) || !Guid.TryParse(Params.CoordinatorId, out Guid coordinatorId))
            {
                return BadRequest();
            }

            var list = await projectManagerService.GetCoordinatorDoneActvities(supplierConnectionId, coordinatorId, Params.StartDate, Params.EndDate);

            return Ok(mapper.Map<List<ReportedActivityDto>>(list));
        }

        [HttpPut("project/activities/total")]
        public ActionResult<List<ReportedActivityAggregate>> GetTotalReportedActvities(ReportedActivityParams Params)
        {
            if (!Params.EndDate.HasValue  || !Params.StartDate.HasValue || string.IsNullOrEmpty(Params.SupplierConnectionId) || !Guid.TryParse(Params.SupplierConnectionId, out Guid supplierConnectionId))
            {
                return BadRequest();
            }

            var list = projectManagerService.GetTotalReportedActvities(supplierConnectionId,Params.StartDate,Params.EndDate);

            return Ok(list);
        }

        [HttpPut("project/activities/done")]
        public ActionResult<List<DoneActivityAggregate>> GetTotalDoneActvities(ReportedActivityParams Params)
        {
            if (!Params.EndDate.HasValue || !Params.StartDate.HasValue || string.IsNullOrEmpty(Params.SupplierConnectionId) || !Guid.TryParse(Params.SupplierConnectionId, out Guid supplierConnectionId))
            {
                return BadRequest();
            }

            var list = projectManagerService.GetTotalDoneActvities(supplierConnectionId, Params.StartDate, Params.EndDate);

            return Ok(list);
        }

        [HttpPut("project/activities")]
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

        [HttpPut("project/activities/change-status")]
        public async Task<ActionResult<ReportedActivityDto>> UpdateActivityStatus(ReportedActivityDto item)
        {
            if (item == null || item.Id == null)
            {
                return BadRequest();
            }

            var memberId = new Guid(User.ClaimValue(ClaimHelper.ClaimId));

            var result = await coordinatorService.UpdateActivity(mapper.Map<ReportedActivity>(item), memberId);

            return Ok(mapper.Map<ReportedActivityDto>(result));

        }
        #endregion

        #region [stocks connection]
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

        [HttpGet("project/stock/all/{id}")]
        public ActionResult<List<ActivityStockDto>> GetActivitiesStock(string id)
        {
            if (string.IsNullOrEmpty(id) || !Guid.TryParse(id, out Guid connectionId))
            {
                return BadRequest();
            }

            var list = activityStockService.GetActivitiesStock(connectionId);

            return Ok(mapper.Map<List<ActivityStockDto>>(list));
        }

        [HttpGet("project/stock/current/{id}")]
        public async Task<ActionResult<ActivityStockDto>> GetCurrentStock(string id)
        {
            if (string.IsNullOrEmpty(id) || !Guid.TryParse(id, out Guid connectionId))
            {
                return BadRequest();
            }

            var stock = await activityStockService.GetCurrentStock(connectionId);

            return Ok(mapper.Map<ActivityStockDto>(stock));
        }

        [HttpPut("project/stock/{id}")]
        public async Task<ActionResult> SaveActivityStock(ActivityStockDto item, string id)
        {
            if (item == null || !Guid.TryParse(id, out Guid connectionId))
            {
                return BadRequest();
            }

            item.UpdateBy = new Guid(User.ClaimValue(ClaimHelper.ClaimId));

            await activityStockService.SaveActivityStock(mapper.Map<ActivityStock>(item),connectionId);

            return Ok();
        }

        [HttpPut("project/stock/status")]
        public async Task<ActionResult<ActivityStock>> UpdateStatusStock(ActivityStockDto item)
        {
            if (item == null)
            {
                return BadRequest();
            }

            var stock = await activityStockService.UpdateStatusStock(mapper.Map<ActivityStock>(item));

            return Ok(mapper.Map<ActivityStockDto>(stock));
        }

        [HttpPut("activities/activitystock/attach")]
        public async Task<ActionResult<ReportedActivityDto>> AttachActivityStock(ReportedActivityDto item)
        {
            if (item == null || item.Id == null || item.ActualParticipants == null)
            {
                return BadRequest();
            }

            var memberId = new Guid(User.ClaimValue(ClaimHelper.ClaimId));

            var result = await coordinatorService.AttachActivityStock(mapper.Map<ReportedActivity>(item), memberId);

            return Ok(mapper.Map<ReportedActivityDto>(result));

        }
        #endregion

        #region [load by excel]
        [HttpGet("activities/export-excel")]
        public ActionResult DownloadActivitiesExcel()
        {
            ExcelPackage.LicenseContext = LicenseContext.NonCommercial;

            var stream = new MemoryStream();

            using (var package = new ExcelPackage())
            {
                var worksheet = package.Workbook.Worksheets.Add("הדור הבא");

                worksheet.View.RightToLeft = true;

                string[] headers = new[]
                {
                "תאריך", "שעת התחלה", "שעת סיום", "כתובת",
                "נושא היחידה", "סוג היחידה", "שם הרכז",
                "טלפון הרכז", "מייל הרכז", "כמות משתתפים", "הערות"
                };

                for (int i = 0; i < headers.Length; i++)
                {
                    worksheet.Cells[1, i + 1].Value = headers[i];
                }

                var validUnitTypes = new[] { "מפגשי לימוד", "הרצאה ייחודית", "קבוצת לימוד" };
                var validation = worksheet.DataValidations.AddListValidation("F2:F10000");
                foreach (var value in validUnitTypes)
                    validation.Formula.Values.Add(value);

                validation.ShowErrorMessage = true;
                validation.ErrorTitle = "ערך לא חוקי";
                validation.Error = "יש לבחור ערך מתוך הרשימה בלבד.";

                var dateRange = worksheet.Cells["A2:A10000"];
                dateRange.Style.Numberformat.Format = "dd/MM/yyyy";

                var validationDate = worksheet.DataValidations.AddDateTimeValidation("A2:A10000");
                validationDate.Operator = OfficeOpenXml.DataValidation.ExcelDataValidationOperator.between;
                validationDate.Formula.Value = new DateTime(2020, 1, 1);
                validationDate.Formula2.Value = new DateTime(2040, 12, 31);
                validationDate.ShowErrorMessage = true;
                validationDate.ErrorTitle = "תאריך לא חוקי";
                validationDate.Error = "יש להזין תאריך בין 01/01/2020 ל־31/12/2040";


                package.SaveAs(stream);
            }

            stream.Position = 0;

            return File(
                stream,
                "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                "תבנית_הזנת_נתונים.xlsx"
            );
        }

        [HttpPost("activities/import-excel/{id}")]
        public async Task<ActionResult> ImportActivitiesExcel(IFormFile file, string id)
        {
            if (file == null || !Guid.TryParse(id, out Guid SupplierConnectionId))
            {
                return BadRequest();
            }

            var (ok, error) = await FileValidation.ValidateAsync(
                file,
                maxBytes: 10_000_000
            );

            if (!ok)
            {
                return BadRequest(error);
            }

            var memberId = new Guid(User.ClaimValue(ClaimHelper.ClaimId));


            ExcelPackage.LicenseContext = LicenseContext.NonCommercial;

            var records = new List<ActivityExcelRecord>();

            using (var package = new ExcelPackage(file.OpenReadStream()))
            {
                var worksheet = package.Workbook.Worksheets["הדור הבא"];
                int rowCount = worksheet.Dimension.Rows;
                ActivityExcelRecord record;

                for (int row = 2; row <= rowCount; row++)
                {
                    try
                    {
                        record = new ActivityExcelRecord
                        {
                            SupplierConnectionId = SupplierConnectionId,
                            ConnectionActivityId = new Random().Next(1, 3),
                            ActivityId = new Random().Next(1, 3),
                            StatusId = (int)ActivityStatus.Assigned,
                            AssignBy = memberId,
                            UpdateBy = memberId,
                            BranchName = worksheet.Cells[row, 1].Text,
                            Date = DateTime.Parse(worksheet.Cells[row, 2].Text),
                            StartTime = TimeSpan.Parse(worksheet.Cells[row, 3].Text),
                            EndTime = TimeSpan.Parse(worksheet.Cells[row, 4].Text),
                            Address = worksheet.Cells[row, 5].Text,
                            UnitTopic = worksheet.Cells[row, 6].Text,
                            UnitType = worksheet.Cells[row, 7].Text,
                            ProjectName = worksheet.Cells[row, 8].Text,
                            CoordinatorName = worksheet.Cells[row, 9].Text,
                            CoordinatorPhone = worksheet.Cells[row, 10].Text,
                            CoordinatorEmail = worksheet.Cells[row, 11].Text,
                            ParticipantCount = int.TryParse(worksheet.Cells[row, 12].Text, out int count) ? count : 0,
                            Notes = worksheet.Cells[row, 13].Text
                        };
                    }
                    catch (Exception)
                    {
                        continue;
                    }
                    
                    records.Add(record);
                }
            }

            var list = mapper.Map<List<ReportedActivity>>(records);

            projectManagerService.AddActivities(list);

            return Ok();
        }

        #endregion

        #region [Private Methods]
        private async Task SendCoordinatorInvitationEmail(string coordinatorName, string recipientEmail, string projectName, string projectManagerName)
        {
            if (string.IsNullOrWhiteSpace(recipientEmail))
                return;

            string subject = emailConfig?.InviteCoordinatorMessage.Subject;

            string bodyTemplate = emailConfig?.InviteCoordinatorMessage.Body;

            string actionUrl = emailConfig?.InviteCoordinatorMessage.Url;

            string body = string.Format(bodyTemplate, coordinatorName, projectManagerName, projectName, actionUrl);

            await notificationService.SendEmailAsync(recipientEmail, subject, body, isHtml: true);
        }

        #endregion

    }
}
