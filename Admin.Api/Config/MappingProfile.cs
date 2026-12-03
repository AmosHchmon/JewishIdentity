using Admin.Api.ViewModel;
using Admin.Api.ViewModel.Mobile;
using AutoMapper;
using Core.Helpers;
using Core.Model;
using DataModel.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Admin.Api.Config
{
    public class MappingProfile : Profile
    {
        public MappingProfile()
        {
            #region [admin mapping]
            CreateMap<ListItem, ListItemDto>().ReverseMap();

            CreateMap<ListType, ListTypeDto>().ReverseMap();

            CreateMap<Supplier, SupplierDto>().ReverseMap();

            CreateMap<Project, ProjectDto>()
                .ForMember(d => d.Files, opt => opt.MapFrom(s => new List<FileResult>() { new FileResult() { FileId = s.FileId.ToString(), Name = s.File.FileName } }))
                .ReverseMap()
                .ForMember(d => d.FileId, opt => opt.MapFrom(s => s.Files.FirstOrDefault().FileId));

            CreateMap<Member, MemberDto>()
                .ForMember(d => d.MemberTypeDescription, opt => opt.MapFrom(s => s.MemberType.Text))
                .ReverseMap()
                .ForMember(d => d.MemberType, opt => opt.Ignore());

            CreateMap<Activity, ActivityDto>()
               .ReverseMap();

            CreateMap<PeakEvent, PeakEventDto>()
                .ReverseMap();
            #endregion

            #region [planning mapping]

            CreateMap<SupplierConnection, SupplierConnectionDto>()
                .ForMember(d => d.Status, opt => opt.MapFrom(s => s.Status.Text))
                .ForMember(d => d.ProjectManagerName, opt => opt.MapFrom(s => s.ProjectManager.FullName))
                .ForMember(d => d.ProjectName, opt => opt.MapFrom(s => s.Project.Name))
                .ForMember(d => d.SupplierName, opt => opt.MapFrom(s => s.Supplier.Name))
                .ForMember(d => d.TotalActivities, opt => opt.MapFrom(s => s.Activities.SelectMany(x => x.ReportedActivities).Count()))
                .ForMember(d => d.TotalPeakEvents, opt => opt.MapFrom(s => s.PeakEvents.Count()))
                .ForMember(d => d.ConnectionFiles, opt => opt.MapFrom(s => new List<FileResult>() { new FileResult() { FileId = s.ConnectionFile.Id.ToString(), Name = s.ConnectionFile.FileName } }))
                .ReverseMap()
                .ForMember(d => d.ConnectionFileId, opt => opt.MapFrom(s => s.ConnectionFiles.FirstOrDefault().FileId))
                .ForMember(d => d.Project, opt => opt.Ignore())
                .ForMember(d => d.ProjectManager, opt => opt.Ignore())
                .ForMember(d => d.Supplier, opt => opt.Ignore())
                .ForMember(d => d.Status, opt => opt.Ignore());

            CreateMap<ConnectionActivity, ConnectionActivityDto>()
                .ForMember(d => d.ActivityName, opt => opt.MapFrom(s => s.Activity.Name))
                .ForMember(d => d.SupplierConnectionId, opt => opt.MapFrom(s => s.SupplierConnectionId.ToString()))
                .ForMember(d => d.Coordinators, opt => opt.MapFrom(s => s.Coordinators.Select(x => x.MemberId.ToString())))
                .ForMember(d => d.UsedBudget, opt => opt.MapFrom(s => s.ReportedActivities == null ? null : s.ReportedActivities.Where(x => x.StatusId == (int)ActivityStatus.AdminintrationConfirmed || x.StatusId == (int)ActivityStatus.AdminintrationExceptionalConfirmed).Sum(x => x.ConnectionActivity.UnitCost)))
                .ReverseMap()
                .ForMember(d => d.Activity, opt => opt.Ignore())
                .ForMember(d => d.SupplierConnectionId, opt => opt.MapFrom(s => new Guid(s.SupplierConnectionId)));

            CreateMap<ConnectionPeakEvent, ConnectionPeakEventDto>()
                .ForMember(d => d.PeakEventName, opt => opt.MapFrom(s => s.PeakEvent.Name))
                .ForMember(d => d.SupplierConnectionId, opt => opt.MapFrom(s => s.SupplierConnectionId.ToString()))
                .ReverseMap()
                .ForMember(d => d.PeakEvent, opt => opt.Ignore())
                .ForMember(d => d.SupplierConnectionId, opt => opt.MapFrom(s => new Guid(s.SupplierConnectionId)));

            CreateMap<ConnectionActivityCondition, ConnectionActivityConditionDto>()
                .ForMember(d => d.ActivityConditionTypeDesc, opt => opt.MapFrom(s => s.ActivityConditionType.Text))
                .ReverseMap()
                .ForMember(d => d.ActivityConditionType, opt => opt.Ignore());
            #endregion

            #region [projects mapping]

            CreateMap<Coordinator, CoordinatorDto>()
                .ForMember(d => d.FullName, opt => opt.MapFrom(s => s.Member.FullName))
                .ForMember(d => d.Mail, opt => opt.MapFrom(s => s.Member.Mail))
                .ForMember(d => d.MemberId, opt => opt.MapFrom(s => s.Member.Id))
               .ReverseMap();

            CreateMap<CoordinatorConnectionActivity, CoordinatorDto>()
                .ForMember(d => d.MemberId, opt => opt.MapFrom(s => s.Member.Id))
               .ReverseMap();

            CreateMap<Member, InviteMemberDto>().ReverseMap();

            CreateMap<Member, InviteMemberDto>().ReverseMap();

            CreateMap<ActivityExcelRecord, ReportedActivity>()
               .ForMember(d => d.Date, opt => opt.MapFrom(s => s.Date))
               .ForMember(d => d.StartTime, opt => opt.MapFrom(s => s.StartTime.ToString()))
               .ForMember(d => d.EndTime, opt => opt.MapFrom(s => s.EndTime.ToString()))
               .ForMember(d => d.Location, opt => opt.MapFrom(s => s.Address))
               .ForMember(d => d.Content, opt => opt.MapFrom(s => s.UnitTopic))
               .ForMember(d => d.ContactPhoneNumber, opt => opt.MapFrom(s => s.CoordinatorPhone))
               .ForMember(d => d.Participants, opt => opt.MapFrom(s => s.ParticipantCount))
               .ForMember(d => d.Description, opt => opt.MapFrom(s => s.Notes))
               .AfterMap((s, d) => d.UpdateOn = DateTime.Now)
               .AfterMap((s, d) => d.CreatedOn = DateTime.Now)
               .ReverseMap();

            #endregion

            #region [mobile mapping]
            CreateMap<ReportedActivity, ReportedActivityDto>()
                .ForMember(d => d.ReportedName, opt => opt.MapFrom(s => s.Reporter.FullName))
                .ForMember(d => d.Status, opt => opt.MapFrom(s => s.Status.Text))
                .ForMember(d => d.StockId, opt => opt.MapFrom(s => s.ActivityStockId))
                .ForMember(d => d.UnitCost, opt => opt.MapFrom(s => s.ConnectionActivity.UnitCost))
                .ForMember(d => d.Duration, opt => opt.MapFrom(s => GetTimeSpanDuration(s.StartTime, s.EndTime)))
                .ForMember(d => d.StockName, opt => opt.MapFrom(s => s.ActivityStock == null ? string.Empty : s.ActivityStock.Name))
                .ReverseMap()
                .ForMember(d => d.ConnectionActivity, opt => opt.Ignore())
                .ForMember(d => d.Status, opt => opt.Ignore())
                .ForMember(d => d.Reporter, opt => opt.Ignore())
                .ForMember(d => d.Activity, opt => opt.Ignore())
                .ForMember(d => d.SupplierConnectionId, opt => opt.MapFrom(s => new Guid(s.SupplierConnectionId)));
            #endregion

        }

        private string GetTimeSpanDuration(string startTime, string endTime)
        {
            try
            {
                var start = new TimeSpan(Convert.ToInt32(startTime.Split(':').First()), Convert.ToInt32(startTime.Split(':').Last()), 0);
                var end = new TimeSpan(Convert.ToInt32(endTime.Split(':').First()), Convert.ToInt32(endTime.Split(':').Last()), 0);

                var gap = end - start;

                return gap.TotalMinutes.ToString();
            }
            catch (Exception)
            {
                return string.Empty;
            }


        }
    }
}

