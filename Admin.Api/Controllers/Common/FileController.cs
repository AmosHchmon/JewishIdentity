using Admin.Api.Helpers;
using Core.Helpers;
using Identity.Services.DbServices;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Admin.Api.Controllers
{
    [Produces("application/json")]
    [Route("[controller]")]
    //[Authorize]
    [ApiController]
    public class FileController : ControllerBase
    {
        private readonly FileService fileService;
        public FileController(FileService fileService)
        {
            this.fileService = fileService;
        }

        [HttpPost("upload")]
        public async Task<IActionResult> Upload(List<IFormFile> files)
        {
            if (files.Count == 0)
            {
                return BadRequest();
            }

            foreach (var file in files)
            {
                var (ok, error) = await FileValidation.ValidateAsync(
                    file,
                    maxBytes: 10_000_000
                );

                if (!ok)
                {
                    return BadRequest(error);
                }
            }

            var result = fileService.UploadFiles(files);

            return Ok(result);
        }

        [HttpGet("download/{fileId}")]
        public async Task<IActionResult> DownloadDocument(string fileId)
        {
            var fileResult = await fileService.DownloadFile(fileId);

            return File(fileResult.Content, FileHelper.GetContentType(fileResult.Name));
        }
    }
}
