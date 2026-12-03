using System.Threading.Tasks;

namespace Core.Services
{
    public interface ISmsNotificationService
    {
        Task<bool> SendSmsAsync(string recipientPhoneNumber, string messageText);
        Task<bool> SendOtpSmsAsync(string recipientPhoneNumber, string otpCode);
    }
}
