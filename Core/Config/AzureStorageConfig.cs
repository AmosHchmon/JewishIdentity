using System;
using System.Collections.Generic;
using System.Text;

namespace Core.Config
{
    public class AzureStorageConfig
    {
        public string AccountName { get; set; }
        public string AccountKey { get; set; }
        public string ContainerName { get; set; }
        public string AzureStorageConnectionString { get; set; }
    }
}
