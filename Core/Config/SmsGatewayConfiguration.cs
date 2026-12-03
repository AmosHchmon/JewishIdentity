namespace Core.Config
{
    public class SmsGatewayConfiguration
    {
        // Common Gateway Settings
        public string BaseUrl { get; set; } = "https://apig-g-t.pmo.cloudnet.gov.il/preprod/consume/cio/notify/rest/front-api/v2/send-sms";
        public string EmailBaseUrl { get; set; } = "https://apig-g-t.pmo.cloudnet.gov.il/preprod/consume/cio/notify/rest/front-api/v2/send-email";
        public string ClientId { get; set; } = "YOUR_CLIENT_ID";
        public string ClientSecret { get; set; } = "YOUR_CLIENT_SECRET";
        public string Scope { get; set; } = "front-api:preprod";
        public string GrantType { get; set; } = "client_credentials";
        public string ApplicationId { get; set; } = "2FFADA1B-F789-407F-9F8A-D7405B446BF2";
        public int RecipientType { get; set; } = 0;
        public bool BypassSslValidation { get; set; }

        // SMS Specific
        public string SmsSenderName { get; set; } = "truepass";
        public string OtpMessageTemplate { get; set; } = "קוד האימות שלך לכניסה למערכת הוא: {0}";

        // Email Specific
        public string MailSenderName { get; set; } = "zehut";
        public string MailSubjectTemplate { get; set; } = "קוד אימות - אפליקציית זהות";
        public string MailMessageTemplate { get; set; } = "קוד האימות שלך הוא: {0}";
        public string ReplyToMailAddress { get; set; } = "";
        public string TagName { get; set; } = "";
        public bool IsMessageTextHtml { get; set; } = false;
    }

    public class NotificationGatewayConfiguration : SmsGatewayConfiguration
    {
    }
}
