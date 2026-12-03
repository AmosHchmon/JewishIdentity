using Core.Helpers;
using DataModel;
using DataModel.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Admin.Api.Helpers
{
    public class DbHelper
    {
        private readonly IdentityContext db;
        public DbHelper(IdentityContext db)
        {
            this.db = db;
        }

        public void InitDB()
        {
            using (var transaction = db.Database.BeginTransaction())
            {
                try
                {
                    InitListType();

                    InitListItems();

                    InitMembers();

                    InitSuppliers();

                    InitProjects();

                    InitActivitiesType();

                    InitEventsType();

                    transaction.Commit();

                }
                catch (Exception ex)
                {
                    transaction.Rollback();
                    throw;
                }
            }

        }


        #region [private methods]

        private void InitListType()
        {
            foreach (EntityType type in (EntityType[])Enum.GetValues(typeof(EntityType)))
            {
                var obj = new ListType()
                {
                    Id = (int)type,
                    Text = type.GetEnumDescription()
                };

                db.ListTypes.Add(obj);
            }

            db.SaveChanges();

        }

        private void InitListItems()
        {
            var count = 1;
            foreach (MemberType type in (MemberType[])Enum.GetValues(typeof(MemberType)))
            {
                var obj = new ListItem()
                {
                    Key = (int)EntityType.MemberType + count++,
                    ListTypeId = (int)EntityType.MemberType,
                    Text = type.GetEnumDescription()
                };

                db.ListItems.Add(obj);
            }

            count = 1;
            foreach (ConnectionStatus type in (ConnectionStatus[])Enum.GetValues(typeof(ConnectionStatus)))
            {
                var obj = new ListItem()
                {
                    Key = (int)EntityType.ConnectionStatus + count++,
                    ListTypeId = (int)EntityType.ConnectionStatus,
                    Text = type.GetEnumDescription()
                };

                db.ListItems.Add(obj);
            }

            count = 1;
            foreach (ClassificationLevel type in (ClassificationLevel[])Enum.GetValues(typeof(ClassificationLevel)))
            {
                var obj = new ListItem()
                {
                    Key = (int)EntityType.ClassificationSupplier + count++,
                    ListTypeId = (int)EntityType.ClassificationSupplier,
                    Text = type.GetEnumDescription()
                };

                db.ListItems.Add(obj);
            }

            count = 1;
            foreach (ActivityConditionType type in (ActivityConditionType[])Enum.GetValues(typeof(ActivityConditionType)))
            {
                var obj = new ListItem()
                {
                    Key = (int)EntityType.ActivityConditionType + count++,
                    ListTypeId = (int)EntityType.ActivityConditionType,
                    Text = type.GetEnumDescription()
                };

                db.ListItems.Add(obj);
            }


            count = 1;
            foreach (ActivityStatus type in (ActivityStatus[])Enum.GetValues(typeof(ActivityStatus)))
            {
                var obj = new ListItem()
                {
                    Key = (int)EntityType.ActivityStatus + count++,
                    ListTypeId = (int)EntityType.ActivityStatus,
                    Text = type.GetEnumDescription()
                };

                db.ListItems.Add(obj);
            }

            count = 1;
            foreach (StockStatus type in (StockStatus[])Enum.GetValues(typeof(StockStatus)))
            {
                var obj = new ListItem()
                {
                    Key = (int)EntityType.StockStatus + count++,
                    ListTypeId = (int)EntityType.StockStatus,
                    Text = type.GetEnumDescription()
                };

                db.ListItems.Add(obj);
            }

            count = 1;
            foreach (InspectStatus type in (InspectStatus[])Enum.GetValues(typeof(InspectStatus)))
            {
                var obj = new ListItem()
                {
                    Key = (int)EntityType.InspectStatus + count++,
                    ListTypeId = (int)EntityType.InspectStatus,
                    Text = type.GetEnumDescription()
                };

                db.ListItems.Add(obj);
            }



            db.SaveChanges();
        }

        private void InitSuppliers()
        {
            var list = new List<Supplier>
            {
                new Supplier { Name = "מגלי''ם",SupplierGovId = "1266822" ,ClassificationId = (int)ClassificationLevel.Stage3,UpdateBy = new Guid(Constants.MasterUser) },
                new Supplier { Name = "החברה למתנסי''ם",SupplierGovId = "556992121" ,ClassificationId = (int)ClassificationLevel.Stage4 ,UpdateBy = new Guid(Constants.MasterUser) },
            };

            db.Suppliers.AddRange(list);

            db.SaveChanges();
        }

        private void InitProjects()
        {
            var list = new List<Project>
            {
                new Project { Name = "קבלת שבת", TenderId = "06625666",Date = DateTime.Now,UpdateBy = new Guid(Constants.MasterUser) },
                new Project { Name = "שמחה וששון לכל ילד בלון", TenderId = "06584129",Date = DateTime.Now,UpdateBy = new Guid(Constants.MasterUser) },
            };

            db.Projects.AddRange(list);

            db.SaveChanges();
        }

        private void InitMembers()
        {
            var list = new List<Member>
            {
                new Member { FullName = "עמוס חכמון",UserName = "amosh" , Mail = "amosh@dat.gov.il",Id = new Guid(Constants.MasterUser), MemberTypeId = (int)MemberType.SystemManager ,PhoneNumber = "0546854929"},
                new Member { FullName = "יעקב ליפשיץ",UserName = "yakovl" , Mail = "yakovl@dat.gov.il",MemberTypeId = (int)MemberType.ProjectManager },
                new Member { FullName = "אביה שמחיוף",UserName = "avias" , Mail = "avias@dat.gov.il",MemberTypeId = (int)MemberType.ProjectManager },
                new Member { FullName = "מיכל נעמד",UserName = "michaln" , Mail = "michaln@dat.gov.il",MemberTypeId = (int)MemberType.SystemManager },
            };

            db.Members.AddRange(list);

            db.SaveChanges();
        }

        private void InitActivitiesType()
        {
            var list = new List<Activity>
            {
                new Activity { Name = "יום עיון",Description = "" ,UpdateBy = new Guid(Constants.MasterUser)},
                new Activity { Name = "סיור",Description = "" ,UpdateBy = new Guid(Constants.MasterUser)},
                new Activity { Name = "הרצאה",Description = "" ,UpdateBy = new Guid(Constants.MasterUser)},

            };

            db.Activities.AddRange(list);

            db.SaveChanges();
        }

        private void InitEventsType()
        {
            var list = new List<PeakEvent>
            {
                new PeakEvent { Name = "הופעה",Description = "" ,UpdateBy = new Guid(Constants.MasterUser)},
                new PeakEvent { Name = "פעילות נוער יומית",Description = "" ,UpdateBy = new Guid(Constants.MasterUser)},

            };

            db.PeakEvents.AddRange(list);

            db.SaveChanges();
        }

        //private void InitSupplierConnection()
        //{
        //    var list = new List<SupplierConnection>
        //    {
        //        new SupplierConnection {  },

        //    };

        //    db.PeakEvents.AddRange(list);

        //    db.SaveChanges();
        //}

        #endregion
    }
}
