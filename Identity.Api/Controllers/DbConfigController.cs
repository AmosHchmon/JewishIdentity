using System;
using System.Linq;
using System.Threading.Tasks;
using DataModel;
using Identity.Api.Helpers;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;

namespace Identity.Api.Controllers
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

        [HttpGet("log")]
        public IActionResult Log()
        {
            logger.LogError($"Exception information:test logging");

            return Ok();
        }

        [HttpGet("status-db")]
        public IActionResult StatusDB()
        {
            var result = db.ListItems.FirstOrDefault()?.Text;

            return Ok(result);
        }
    }
}
