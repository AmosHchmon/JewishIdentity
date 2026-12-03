using Core.Config;
using Core.Model;
using Microsoft.Extensions.Logging;
using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.Net.Http;
using System.Text;
using System.Threading.Tasks;

namespace Core.Services
{
    public class NotificationService : INotificationService
    {
        private readonly HttpClient httpClient;
        private readonly SmsGatewayConfiguration config;
        private readonly ILogger<NotificationService> logger;

        public NotificationService(HttpClient httpClient, SmsGatewayConfiguration config, ILogger<NotificationService> logger)
        {
            this.httpClient = httpClient ?? throw new ArgumentNullException(nameof(httpClient));
            this.config = config ?? throw new ArgumentNullException(nameof(config));
            this.logger = logger ?? throw new ArgumentNullException(nameof(logger));
        }

        public async Task<NotificationResult> SendSmsWithResultAsync(string recipientPhoneNumber, string messageText)
        {
            if (string.IsNullOrWhiteSpace(recipientPhoneNumber))
                throw new ArgumentException("Recipient phone number cannot be empty.", nameof(recipientPhoneNumber));

            if (string.IsNullOrWhiteSpace(messageText))
                throw new ArgumentException("Message text cannot be empty.", nameof(messageText));

            var payload = new
            {
                applicationId = config.ApplicationId,
                smsMessageText = messageText,
                smsSenderName = config.SmsSenderName,
                recipient = recipientPhoneNumber.Trim(),
                recipientType = config.RecipientType
            };

            return await ExecuteGatewayRequestAsync(config.BaseUrl, payload, recipientPhoneNumber, "SMS");
        }

        public async Task<bool> SendSmsAsync(string recipientPhoneNumber, string messageText)
        {
            var result = await SendSmsWithResultAsync(recipientPhoneNumber, messageText);
            return result.IsSuccess;
        }

        public async Task<bool> SendOtpSmsAsync(string recipientPhoneNumber, string otpCode)
        {
            string messageText = string.Format(config.OtpMessageTemplate, otpCode);
            var result = await SendSmsWithResultAsync(recipientPhoneNumber, messageText);
            return result.IsSuccess;
        }

        public async Task<NotificationResult> SendEmailAsync(string recipientEmail, string subjectText, string messageText, bool isHtml = true)
        {
            if (string.IsNullOrWhiteSpace(recipientEmail))
                throw new ArgumentException("Recipient email address cannot be empty.", nameof(recipientEmail));

            if (string.IsNullOrWhiteSpace(messageText))
                throw new ArgumentException("Message text cannot be empty.", nameof(messageText));

            string subject = string.IsNullOrWhiteSpace(subjectText) ? config.MailSubjectTemplate : subjectText;

            var payload = new
            {
                applicationId = config.ApplicationId,
                tagName = config.TagName ?? "",
                mailSubjectText = subject,
                mailMessageText = messageText,
                recipient = recipientEmail.Trim(),
                recipientType = config.RecipientType,
                replyToMailAddress = config.ReplyToMailAddress ?? "",
                mailSenderName = config.MailSenderName ?? "zehut",
                bcc = new List<string>(),
                isMessageTextHtml = isHtml || config.IsMessageTextHtml
            };

            string emailUrl = string.IsNullOrWhiteSpace(config.EmailBaseUrl)
                ? "https://apig-g-t.pmo.cloudnet.gov.il/preprod/consume/cio/notify/rest/front-api/v2/send-email"
                : config.EmailBaseUrl;

            return await ExecuteGatewayRequestAsync(emailUrl, payload, recipientEmail, "Email");
        }

        public async Task<NotificationResult> SendOtpAsync(string recipient, string otpCode, OtpChannel channel)
        {
            if (channel == OtpChannel.Email)
            {
                string messageText = string.Format(config.MailMessageTemplate, otpCode);
                return await SendEmailAsync(recipient, config.MailSubjectTemplate, messageText);
            }
            else
            {
                string messageText = string.Format(config.OtpMessageTemplate, otpCode);
                return await SendSmsWithResultAsync(recipient, messageText);
            }
        }

        private async Task<NotificationResult> ExecuteGatewayRequestAsync(string targetUrl, object payload, string recipient, string channelName)
        {
            try
            {
                var jsonPayload = JsonConvert.SerializeObject(payload);
                var request = new HttpRequestMessage(HttpMethod.Post, targetUrl)
                {
                    Content = new StringContent(jsonPayload, Encoding.UTF8, "application/json")
                };

                // Attach Gateway Headers
                request.Headers.TryAddWithoutValidation("grant_type", config.GrantType);
                request.Headers.TryAddWithoutValidation("x-client-id", config.ClientId);
                request.Headers.TryAddWithoutValidation("x-client-secret", config.ClientSecret);
                request.Headers.TryAddWithoutValidation("x-scope", config.Scope);

                logger.LogInformation("Sending {Channel} via API Gateway to recipient {Recipient} at {Url}", channelName, recipient, targetUrl);

                var response = await httpClient.SendAsync(request);
                var responseContent = await response.Content.ReadAsStringAsync();

                GatewayResponseModel gatewayResp = null;
                try
                {
                    gatewayResp = JsonConvert.DeserializeObject<GatewayResponseModel>(responseContent);
                }
                catch (Exception parseEx)
                {
                    logger.LogWarning(parseEx, "Could not deserialize API Gateway JSON response: {ResponseContent}", responseContent);
                }

                int statusCode = gatewayResp?.StatusCode ?? (response.IsSuccessStatusCode ? 0 : (int)response.StatusCode);
                string statusDescription = gatewayResp?.StatusDescription ?? (response.IsSuccessStatusCode ? "Success" : response.ReasonPhrase);
                string messageId = gatewayResp?.MessageId ?? string.Empty;

                logger.LogInformation("API Gateway {Channel} dispatch result for {Recipient} - MessageId: {MessageId}, StatusCode: {StatusCode}, Description: {Description}",
                    channelName, recipient, messageId, statusCode, statusDescription);

                bool isSuccess = response.IsSuccessStatusCode && statusCode == 0;

                string userMessage = isSuccess
                    ? (string.IsNullOrWhiteSpace(statusDescription) ? "קוד אימות נשלח בהצלחה" : statusDescription)
                    : $"שגיאה בשליחת קוד אימות: {statusDescription} ({statusCode})";

                if (!isSuccess)
                {
                    logger.LogError("API Gateway returned failure for {Channel} to {Recipient}. StatusCode: {StatusCode}, Description: {Description}, MessageId: {MessageId}",
                        channelName, recipient, statusCode, statusDescription, messageId);
                }

                return new NotificationResult
                {
                    IsSuccess = isSuccess,
                    StatusCode = statusCode,
                    StatusDescription = statusDescription,
                    MessageId = messageId,
                    UserMessage = userMessage
                };
            }
            catch (Exception ex)
            {
                logger.LogError(ex, "Failed to send {Channel} to recipient {Recipient} via API Gateway.", channelName, recipient);
                return new NotificationResult
                {
                    IsSuccess = false,
                    StatusCode = -1,
                    StatusDescription = ex.Message,
                    MessageId = string.Empty,
                    UserMessage = $"כישלון בתקשורת מול שער ההודעות: {ex.Message}"
                };
            }
        }
    }
}
