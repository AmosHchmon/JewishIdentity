using Azure.Storage.Blobs;
using Azure.Storage.Blobs.Models;
using Core.Config;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Threading.Tasks;
using static System.Net.WebRequestMethods;

namespace Core.Helpers
{
    public class StorageHelper
    {
        public static Uri UploadToAzureStorage(Stream fileStream, string fileName, AzureStorageConfig storageConfig)
        {
            BlobServiceClient blobServiceClient = new(storageConfig.AzureStorageConnectionString);
            BlobContainerClient containerClient = blobServiceClient.GetBlobContainerClient(storageConfig.ContainerName);
            BlobClient blobClient = containerClient.GetBlobClient(fileName);

            blobClient.Upload(fileStream, true);

            return blobClient.Uri;

        }

        public static byte[] DownloadFromAzureStorage(string fileName, AzureStorageConfig storageConfig)
        {
            BlobServiceClient blobServiceClient = new(storageConfig.AzureStorageConnectionString);
            BlobContainerClient containerClient = blobServiceClient.GetBlobContainerClient(storageConfig.ContainerName);
            BlobClient blobClient = containerClient.GetBlobClient(fileName);

            BlobDownloadInfo download = blobClient.Download();

            return download.Content.ReadFully();
        }



        public static readonly string UnknownAvatar = "https://frenzstore.blob.core.windows.net/subcategory/unknownavatar.png";
    }

}
