using Common;
using Core.Config;
using Core.Helpers;
using Core.Model;
using Core.Resources;
using DataModel;
using DataModel.Entities;
using Microsoft.AspNetCore.Http;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Identity.Services.DbServices
{
    public class FileService
    {
        private readonly StorageConfiguration config;
        private readonly IdentityContext ctx;
        private readonly AzureStorageConfig storageConfig;

        public FileService(StorageConfiguration config, AzureStorageConfig storageConfig, IdentityContext ctx)
        {
            this.config = config;
            this.storageConfig = storageConfig;
            this.ctx = ctx;
        }

        public List<FileResult> UploadFiles(List<IFormFile> files)
        {
            var result = new List<FileResult>();

            foreach (var formFile in files)
            {
                var item = new AppFile() { FileName = formFile.FileName };

                ctx.Files.Add(item);
                ctx.SaveChanges();

                //var uri = StorageHelper.UploadToAzureStorage(formFile.OpenReadStream(), item.Id.ToString(), storageConfig);

                result.Add(new FileResult()
                {
                    Name = formFile.FileName,
                    FileId = item.Id.ToString(),
                });
            }

            return result;
        }

        public async Task<FileResult> DownloadFile(string fileId)
        {
            var id = new Guid(fileId);

            var file = await ctx.Files.SingleOrDefaultAsync(x => x.Id == id);

            if (file == null)
                throw new ApplicationException(UserMessage.FileNotExist);

            var content = StorageHelper.DownloadFromAzureStorage(file.Id.ToString(), storageConfig);

            return new FileResult()
            {
                Content = content,
                Name = file.FileName
            };

        }
    }
}
