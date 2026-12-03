using Core.Model;
using System.Threading.Tasks;

namespace Core.Services
{
    public enum OtpChannel
    {
        SMS = 0,
        Email = 1
    }

    public interface INotificationService : ISmsNotificationService
    {
        Task<NotificationResult> SendSmsWithResultAsync(string recipientPhoneNumber, string messageText);
        Task<NotificationResult> SendEmailAsync(string recipientEmail, string subjectText, string messageText, bool isHtml = true);
        Task<NotificationResult> SendOtpAsync(string recipient, string otpCode, OtpChannel channel);
    }
}
