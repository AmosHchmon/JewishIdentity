using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Reflection;
using System.Text;

namespace Core.Helpers
{
    public static class EnumHelper
    {
        public static string GetEnumDescription(this Enum e)
        {

            FieldInfo fieldInfo = e.GetType().GetField(e.ToString());
            DescriptionAttribute[] enumAttributes = (DescriptionAttribute[])fieldInfo.GetCustomAttributes(typeof(DescriptionAttribute), false);

            if (enumAttributes.Length > 0)
            {
                return enumAttributes[0].Description;
            }

            return e.ToString();

        }

    }

    #region [data model]

    public enum StateHistory
    {
        Deleted,
        Changed
    }
    public enum EntityType
    {
        [Description("סוג משתמש")]
        MemberType = 1000,
        [Description("סיווג ספק")]
        ClassificationSupplier = 2000,
        [Description("סטאטוס התקשרות")]
        ConnectionStatus = 3000,
        [Description("תנאי פעילות")]
        ActivityConditionType = 4000,
        [Description("סטאטוס פעילות")]
        ActivityStatus = 5000,
        [Description("סטאטוס מאגר לשידור")]
        StockStatus = 6000,
        [Description("סטאטוס מבקר")]
        InspectStatus = 7000,
    }

    #endregion

    #region [list item]
    public enum MemberType
    {
        [Description("מנהל מערכת")]
        SystemManager = 1001,

        [Description("מנהלת")]
        Administration = 1002,

        [Description("רפרנט")]
        Referent = 1003,

        [Description("מנהל פרוייקט")]
        ProjectManager = 1004,

        [Description("מבקר")]
        Inspector = 1005,

        [Description("חשב")]
        Accountant = 1006,

        [Description("רכז ראשי")]
        MainCoordinator = 1007,

        [Description("רכז")]
        Coordinator = 1008
    }

    public enum ConnectionStatus
    {
        [Description("פעיל")]
        Opened = 3001,
        [Description("הסתיים")]
        Complete = 3002,
        [Description("השלמת מסמכים")]
        MisDocuments = 3002,
        [Description("נדחה")]
        Canceled = 3004,
    }

    public enum ClassificationLevel
    {
        [Description("רמה 1")]
        Stage1 = 2001,
        [Description("רמה 2")]
        Stage2 = 2002,
        [Description("רמה 3")]
        Stage3 = 2003,
        [Description("רמה 4")]
        Stage4 = 2004
    }

    public enum ActivityConditionType
    {
        [Description("משך זמן מינימלי")]
        Duration = 4001,
        [Description("כמות משתתפים מינימלית")]
        ParticipantQuantity = 4002,
        [Description("כמות פעילויות מינימלית")]
        Stage3 = 4003,
        [Description("אחר")]
        Stage4 = 4004
    }

    public enum ActivityStatus
    {
        [Description("שובץ ביומן")]
        Assigned = 5001,
        [Description("בוטל")]
        Canceled = 5002,
        [Description("אושר לתכנית עבודה")]
        WorkPlansConfirmed = 5003,
        [Description("מוכן לשידור")]
        ReadyToSend = 5004,
        [Description("הועבר לאישור מנהלת")]
        ApprovalPassed = 5005,
        [Description("אושר ע''י המינהלת")]
        AdminintrationConfirmed = 5006,
        [Description("נדחה ע''י המינהלת")]
        AdminintrationRejected = 5007,
        [Description("אושר לתשלום בהחרגה")]
        AdminintrationExceptionalConfirmed = 5008,
        [Description("נדחה ע''י החשבות")]
        AccountantRejected = 5009,
    }

    public enum StockStatus : int
    {
        [Description("מוכן לשידור")]
        Ready = 6001,
        [Description("בוטל")]
        Canceled = 6002,
        [Description("נשלח לאישור תשלום")]
        Sended = 6003,
        [Description("הועבר לבקורת חשב")]
        AccountantReview = 6004,
        [Description("אושר בחשבות")]
        AccountantConfirmed = 6005,
        [Description("הושלם")]
        Completed = 6006,
    }

    public enum InspectStatus : int
    {
        [Description("תקין")]
        Correct = 7001,
        [Description("לא נמצא")]
        NotFound = 7002,
        [Description("לא עומד בתנאים")]
        InCorrect = 7003,
    }

    #endregion

    #region [communication]

    public enum MailType
    {
        UserSend,
        UserFix,
        SupplierApprove,
        SupplierReject,
        SupplierCancel,
    }

    #endregion

}
