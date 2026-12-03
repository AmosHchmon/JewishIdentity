using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Linq;
using System.Net.Mail;
using System.Net;
using System.Security.Principal;
using System.Threading.Tasks;
using Admin.Api.Helpers;
using DataModel;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using Newtonsoft.Json;
using System.Net.Http.Headers;
using System.Net.Http;
using System.Text;

namespace Admin.Api.Controllers
{
    [Produces("application/json")]
    [Route("[controller]")]
    [ApiController]
    public class DbConfigController : ControllerBase
    {
        private readonly IdentityContext db;
        private readonly ILogger logger;

        public DbConfigController(IdentityContext db, ILogger<DbConfigController> logger)
        {
            this.db = db;
            this.logger = logger;
        }

        [HttpPost]
        //[ApiExplorerSettings(IgnoreApi = true)]
        public async Task<IActionResult> CreateDbSchema()
        {
            try
            {
                await db.Database.EnsureDeletedAsync();
                await db.Database.EnsureCreatedAsync();
            }
            catch (Exception)
            {
                throw;
            }

            return Ok();
        }

        [HttpPut]
        //[ApiExplorerSettings(IgnoreApi = true)]
        public IActionResult InitDbData()
        {
            try
            {
                new DbHelper(db).InitDB();
            }
            catch (Exception)
            {
                throw;
            }

            return Ok();
        }

        [HttpGet("status")]
        public IActionResult Status()
        {
            return Ok("OK");
        }

        //[HttpGet("send-mail")]
        //public async Task<IActionResult> SendMail()
        //{
        //    // קבלת אסימון OAuth2
        //    var token = await GetAccessTokenAsync();

        //    if (!string.IsNullOrEmpty(token))
        //    {
        //        logger.LogError("Token received. Sending email...");

        //        // שליחת המייל
        //        await SendEmailAsync(token);
        //    }
        //    else
        //    {
        //        logger.LogError("Failed to get token.");
        //    }

        //    return Ok();
        //}



        [HttpGet("log")]
        public IActionResult Log()
        {
            logger.LogError($"Exception information:test logging");

            return Ok();
        }

        [HttpGet("status-db")]
        public IActionResult StatusDB()
        {
            var result = db.ListItems.FirstOrDefault().Text;

            return Ok(result);
        }

       
    }
}
