using Core.Config;
using Microsoft.Extensions.Logging;
using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.Net;
using System.Net.Http;
using System.Net.Mail;
using System.Text;
using static System.Formats.Asn1.AsnWriter;
using System.Threading.Tasks;
using System.Net.Http.Headers;
using Core.Resources;

namespace Core.Helpers
{
    public class EmailHandler
    {
        private readonly EmailConfiguration emailConfig;
        private readonly ILogger logger;

        public EmailHandler(EmailConfiguration emailConfig, ILogger<EmailHandler> logger)
        {
            this.logger = logger;
            this.emailConfig = emailConfig;
        }

        private SmtpClient InitSmtpClient()
        {
            var smtpClient = new SmtpClient(emailConfig.SmtpConfig.MailServer, emailConfig.SmtpConfig.Port)
            {
                UseDefaultCredentials = false,
                Credentials = new NetworkCredential(emailConfig.SmtpConfig.MailServerUsername, emailConfig.SmtpConfig.MailServerPassword),
                EnableSsl = true,
                DeliveryMethod = SmtpDeliveryMethod.Network
            };
            
            return smtpClient;
        }

        private MailMessage InitMailMessage(string subject, string body, Dictionary<string,string> attachments = null)
        {
            var mailMessge = new MailMessage
            {
                From = new MailAddress(emailConfig.SmtpConfig.SenderEmail),
                Body = body,
                Subject = subject,
                IsBodyHtml = true
            };
            
            if(attachments != null)
            {
                foreach (var file in attachments)
                {
                    var attch = new Attachment(file.Key)
                    {
                        Name = file.Value
                    };

                    mailMessge.Attachments.Add(attch);
                }
            }

            return mailMessge;
        }

        public void SendEmail(string toEmail, string subject, string body, Dictionary<string, string> attachments = null)
        {
            SmtpClient client = InitSmtpClient();

            MailMessage mailMessage = InitMailMessage(subject, body, attachments);

            mailMessage.To.Add(toEmail);

            try
            {
                client.Send(mailMessage);
            }
            catch (Exception ex)
            {
                logger.LogError(ex, $"Send mail exception information: {ex.InnerException ?? ex}");
            }

        }

        public async Task SendEmailOverGraph(string toEmail, string subject, string body)
        {

            var token = await GetAccessTokenAsync();

            try
            {
                await SendEmailAsync(token,subject,body,toEmail);
            }
            catch (Exception ex)
            {
                logger.LogError(ex, $"Send mail exception information: {ex.InnerException ?? ex}");
                throw new ApplicationException(UserMessage.ErrorSendMail);
            }

        }

        private async Task<string> GetAccessTokenAsync()
        {
            using (var httpClient = new HttpClient())
            {
                var url = $"https://login.microsoftonline.com/{emailConfig.GraphConfig.TenantId}/oauth2/v2.0/token";
                var body = new StringContent($"client_id={emailConfig.GraphConfig.ClientId}&scope={emailConfig.GraphConfig.Scope}&client_secret={emailConfig.GraphConfig.ClientSecret}&grant_type=client_credentials", Encoding.UTF8, "application/x-www-form-urlencoded");

                var response = await httpClient.PostAsync(url, body);
                var responseContent = await response.Content.ReadAsStringAsync();

                if (response.IsSuccessStatusCode)
                {
                    dynamic json = JsonConvert.DeserializeObject(responseContent);
                    return json.access_token;
                }

                logger.LogError($"Failed to get token. Status Code: {response.StatusCode}, Response: {responseContent}");
                throw new ApplicationException(UserMessage.ErrorSendMail);
            }
        }

        private async Task SendEmailAsync(string token,string subject, string body, string toEmail)
        {

            var emailMessage = new
            {
                message = new
                {
                    subject = subject,
                    body = new
                    {
                        contentType = "HTML",
                        content = body
                    },
                    toRecipients = new[]
                    {
                        new
                        {
                            emailAddress = new
                            {
                                address = toEmail
                            }
                        }
                    }
                },
                saveToSentItems = "true"
            };

            var emailContent = JsonConvert.SerializeObject(emailMessage);

            using (var httpClient = new HttpClient())
            {
                httpClient.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);
                var url = $"https://graph.microsoft.com/v1.0/users/{emailConfig.GraphConfig.SenderEmail}/sendMail";
                var content = new StringContent(emailContent, Encoding.UTF8, "application/json");

                var response = await httpClient.PostAsync(url, content);
                var responseContent = await response.Content.ReadAsStringAsync();

                if (!response.IsSuccessStatusCode) 
                { 
                    throw new ApplicationException(UserMessage.ErrorSendMail);
                }
            }

        }

    }
}
