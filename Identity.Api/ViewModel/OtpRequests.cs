using Core.Services;

namespace Identity.Api.ViewModel
{
    public class SendOtpRequest
    {
        public string Recipient { get; set; }
        public string PhoneNumber { get; set; }
        public string Email { get; set; }
        public string UserName { get; set; }
        public OtpChannel Channel { get; set; } = OtpChannel.SMS;
    }

    public class VerifyOtpLoginRequest
    {
        public string PhoneNumber { get; set; }
        public string Email { get; set; }
        public string OtpNumber { get; set; }
    }
}
