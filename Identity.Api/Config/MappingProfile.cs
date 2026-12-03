using AutoMapper;
using Core.Helpers;
using Core.Model;
using DataModel.Entities;
using Identity.Api.ViewModel;
using System;
using System.Collections.Generic;
using System.Linq;

namespace Identity.Api.Config
{
    /// <summary>
    /// Mapping profile limited to the DTOs served to IdentityApp.
    /// Mapping rules are identical to the corresponding ones in Admin.Api.Config.MappingProfile.
    /// </summary>
    public class MappingProfile : Profile
    {
        public MappingProfile()
        {
            CreateMap<ListItem, ListItemDto>().ReverseMap();

            CreateMap<Activity, ActivityDto>().ReverseMap();

            CreateMap<Member, MemberDto>()
                .ForMember(d => d.MemberTypeDescription, opt => opt.MapFrom(s => s.MemberType.Text))
                .ReverseMap()
                .ForMember(d => d.MemberType, opt => opt.Ignore());

            CreateMap<SupplierConnection, SupplierConnectionDto>()
                .ForMember(d => d.Status, opt => opt.MapFrom(s => s.Status.Text))
                .ForMember(d => d.ProjectManagerName, opt => opt.MapFrom(s => s.ProjectManager.FullName))
                .ForMember(d => d.ProjectName, opt => opt.MapFrom(s => s.Project.Name))
                .ForMember(d => d.SupplierName, opt => opt.MapFrom(s => s.Supplier.Name))
                .ForMember(d => d.TotalActivities, opt => opt.MapFrom(s => s.Activities.SelectMany(x => x.ReportedActivities).Count()))
                .ForMember(d => d.TotalPeakEvents, opt => opt.MapFrom(s => s.PeakEvents.Count()))
                .ForMember(d => d.ConnectionFiles, opt => opt.MapFrom(s => new List<FileResult>() { new FileResult() { FileId = s.ConnectionFile.Id.ToString(), Name = s.ConnectionFile.FileName } }));

            CreateMap<ConnectionActivity, ConnectionActivityDto>()
                .ForMember(d => d.ActivityName, opt => opt.MapFrom(s => s.Activity.Name))
                .ForMember(d => d.SupplierConnectionId, opt => opt.MapFrom(s => s.SupplierConnectionId.ToString()))
                .ForMember(d => d.Coordinators, opt => opt.MapFrom(s => s.Coordinators.Select(x => x.MemberId.ToString())))
                .ForMember(d => d.UsedBudget, opt => opt.MapFrom(s => s.ReportedActivities == null ? null : s.ReportedActivities.Where(x => x.StatusId == (int)ActivityStatus.AdminintrationConfirmed || x.StatusId == (int)ActivityStatus.AdminintrationExceptionalConfirmed).Sum(x => x.ConnectionActivity.UnitCost)));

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
        }

        private static string GetTimeSpanDuration(string startTime, string endTime)
        {
            try
            {
                var start = new TimeSpan(Convert.ToInt32(startTime.Split(':').First()), Convert.ToInt32(startTime.Split(':').Last()), 0);
                var end = new TimeSpan(Convert.ToInt32(endTime.Split(':').First()), Convert.ToInt32(endTime.Split(':').Last()), 0);

                return (end - start).TotalMinutes.ToString();
            }
            catch (Exception)
            {
                return string.Empty;
            }
        }
    }
}
