using DataModel.Entities;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DataModel
{
    public partial class IdentityContext : DbContext
    {
        public virtual DbSet<ListItem> ListItems { get; set; }
        public virtual DbSet<ListType> ListTypes { get; set; }

        public virtual DbSet<Member> Members { get; set; }

        public virtual DbSet<Project> Projects { get; set; }

        public virtual DbSet<Supplier> Suppliers { get; set; }

        public virtual DbSet<AppFile> Files { get; set; }

        public virtual DbSet<Activity> Activities { get; set; }

        public virtual DbSet<Coordinator> Coordinators { get; set; }

        public virtual DbSet<PeakEvent> PeakEvents { get; set; }

        public virtual DbSet<ActivityStock> ActivityStocks { get; set; }

        public virtual DbSet<SupplierConnection> SupplierConnections { get; set; }

        public virtual DbSet<ConnectionActivity> ConnectionActivities { get; set; }

        public virtual DbSet<ConnectionPeakEvent> ConnectionPeakEvents { get; set; }

        public virtual DbSet<ConnectionActivityCondition> ConnectionActivityConditions { get; set; }

        public virtual DbSet<CoordinatorConnectionActivity> CoordinatorConnectionActivities { get; set; }

        public virtual DbSet<ReportedActivity> ReportedActivities { get; set; }

        public virtual DbSet<City> Cities { get; set; }

        public IdentityContext(DbContextOptions<IdentityContext> options) : base(options)
        { }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {

            //define primary key by constraint 
            modelBuilder.Entity<ProjectManager>().HasKey(t => new { t.MemberId, t.SupplierConnectionId });
            modelBuilder.Entity<Coordinator>().HasKey(t => new { t.MemberId, t.SupplierConnectionId });
            modelBuilder.Entity<CoordinatorConnectionActivity>().HasKey(t => new { t.MemberId, t.ConnectionActivityId });



            //unique constraint
            modelBuilder.Entity<ListType>().HasIndex(u => u.Text).IsUnique();
            modelBuilder.Entity<Member>().HasIndex(u => u.Mail).IsUnique();



            foreach (var relationship in modelBuilder.Model.GetEntityTypes().SelectMany(e => e.GetForeignKeys()).Where(fk => fk.DeleteBehavior == DeleteBehavior.Cascade))
            {
                relationship.DeleteBehavior = DeleteBehavior.Restrict;
            }

        }
    }
}
