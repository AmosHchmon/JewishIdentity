using Core.Config;
using Microsoft.Extensions.Logging;
using System.Net.Http;

namespace Core.Services
{
    public class SmsNotificationService : NotificationService
    {
        public SmsNotificationService(HttpClient httpClient, SmsGatewayConfiguration config, ILogger<NotificationService> logger)
            : base(httpClient, config, logger)
        {
        }
    }
}
