using System.Net.Mail;

namespace Core.Config
{
    public class EmailConfiguration
    {
        public SmtpConfig SmtpConfig { get; set; }
        public GraphConfig GraphConfig { get; set; }
        public EmailMessage InviteCoordinatorMessage { get; set; }
        public EmailMessage UserOtp { get; set; }

    }

    public class GraphConfig
    {
        public string ClientId { get; set; }
        public string TenantId { get; set; }
        public string ClientSecret { get; set; }
        public string Scope { get; set; }
        public string SenderEmail { get; set; }
    }

    public class SmtpConfig
    {
        public string MailServer { get; set; }
        public int Port { get; set; }
        public string MailServerUsername { get; set; }
        public string MailServerPassword { get; set; }
        public string SenderName { get; set; }
        public string SenderEmail { get; set; }
    }

    public struct EmailMessage
    {
        public string Subject { get; set; }
        public string Body { get; set; }
        public string Url { get; set; }
    }

}
