using Newtonsoft.Json;

namespace Core.Model
{
    public class GatewayResponseModel
    {
        [JsonProperty("statusCode")]
        public int StatusCode { get; set; }

        [JsonProperty("statusDescription")]
        public string StatusDescription { get; set; }

        [JsonProperty("messageId")]
        public string MessageId { get; set; }
    }

    public class NotificationResult
    {
        public bool IsSuccess { get; set; }
        public int StatusCode { get; set; }
        public string StatusDescription { get; set; }
        public string MessageId { get; set; }
        public string UserMessage { get; set; }
    }
}
