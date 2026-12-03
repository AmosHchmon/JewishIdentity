using Admin.Api.Middleware;
using Core.Config;
using Core.Helpers;
using Core.Services;
using DataModel;
using DataModel.Entities;
using Google.Cloud.SecretManager.V1;
using Identity.Services.DbServices;
using Identity.Services.DbServices.Common;
using Identity.Services.DbServices.Plan;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.CookiePolicy;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi.Models;
using Newtonsoft.Json.Serialization;
using System;
using System.Text;
using System.Threading.Tasks;

namespace Admin.Api
{
    public class Startup
    {
        public Startup(IConfiguration configuration, IWebHostEnvironment env)
        {
            Configuration = configuration;
            Env = env;
        }

        public IConfiguration Configuration { get; }
        public IWebHostEnvironment Env;

        // This method gets called by the runtime. Use this method to add services to the container.
        public void ConfigureServices(IServiceCollection services)
        {
            // ======= Configurations =======
            var storageConfig = new StorageConfiguration();
            var emailConfig = new EmailConfiguration();
            var authConfig = new AuthConfiguration();
            var storeConfig = new AzureStorageConfig();

            Configuration.Bind("Storage", storageConfig);
            Configuration.Bind("EmailConfiguration", emailConfig);
            Configuration.Bind("Authorization", authConfig);
            Configuration.Bind("AzureStorage", storeConfig);

            services.AddSingleton(storageConfig);
            services.AddSingleton(emailConfig);
            services.AddSingleton(authConfig);
            services.AddSingleton(storeConfig);

            // ======= CORS =======
            services.AddCors(options =>
            {
                options.AddPolicy("AllowAll", policy =>
                {
                    policy
                        .AllowAnyOrigin()
                        .AllowAnyHeader()
                        .AllowAnyMethod();
                });
            });

            services.Configure<CookiePolicyOptions>(options =>
            {
                options.Secure = CookieSecurePolicy.Always; // תמיד Secure
                options.MinimumSameSitePolicy = SameSiteMode.Lax; // או Strict לפי צורך
                options.HttpOnly = HttpOnlyPolicy.Always; // מומלץ
            });


            services.AddAutoMapper(typeof(Startup));

            string baseConn = Configuration.GetConnectionString("IdentityDbConfig");

            string finalConn = string.Empty;

            if (!Env.IsDevelopment())
            {
                var password = GetDbPassword();

                finalConn = $"{baseConn}Password={password};";
            }

            services.AddDbContext<IdentityContext>(options =>
            {
                options.UseQueryTrackingBehavior(QueryTrackingBehavior.NoTracking);
                if (Env.IsDevelopment())
                {
                    options.UseSqlServer(Configuration.GetConnectionString("IdentityDbConfig"));
                }
                else
                {
                    options.UseSqlServer(finalConn);
                }
            });

            // ======= Services =======
            var smsConfig = new SmsGatewayConfiguration();
            Configuration.Bind("SmsGateway", smsConfig);
            services.AddSingleton(smsConfig);
            services.AddHttpClient<INotificationService, NotificationService>()
                .ConfigurePrimaryHttpMessageHandler(() =>
                {
                    var handler = new System.Net.Http.HttpClientHandler();
                    if (smsConfig.BypassSslValidation)
                    {
                        handler.ServerCertificateCustomValidationCallback =
                            System.Net.Http.HttpClientHandler.DangerousAcceptAnyServerCertificateValidator;
                    }
                    return handler;
                });

            services.AddHttpClient<ISmsNotificationService, NotificationService>()
                .ConfigurePrimaryHttpMessageHandler(() =>
                {
                    var handler = new System.Net.Http.HttpClientHandler();
                    if (smsConfig.BypassSslValidation)
                    {
                        handler.ServerCertificateCustomValidationCallback =
                            System.Net.Http.HttpClientHandler.DangerousAcceptAnyServerCertificateValidator;
                    }
                    return handler;
                });

            services.AddScoped<ListService>();
            services.AddScoped<FileService>();
            services.AddScoped<SupplierService>();
            services.AddScoped<MemberService>();
            services.AddScoped<ProjectService>();
            services.AddScoped<SupplierConnectionService>();
            services.AddScoped<ActivityService>();
            services.AddScoped<PeakEventService>();
            services.AddScoped<ProjectManagerService>();
            services.AddScoped<CoordinatorService>();
            services.AddScoped<EmailHandler>();
            services.AddScoped<AccountService>();
            services.AddScoped<AccessPermissionsService>();
            services.AddScoped<ProjectManagerActivityService>();
            services.AddScoped<ActivityStockService>();
            services.AddScoped<FinacialService>();

            // ======= Auth =======
            services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
                .AddJwtBearer(options =>
                {
                    options.TokenValidationParameters = new TokenValidationParameters
                    {
                        ValidateIssuer = true,
                        ValidateAudience = true,
                        ValidateLifetime = true,
                        ValidateIssuerSigningKey = true,
                        ValidIssuer = authConfig.Issuer,
                        ValidAudience = authConfig.Audience,
                        ClockSkew = TimeSpan.Zero,
                        IssuerSigningKey = new SymmetricSecurityKey(
                            Encoding.UTF8.GetBytes(authConfig.SecurityKey)
                        ),
                    };
                });

            // ======= Controllers & JSON =======
            services.AddControllers()
                .AddNewtonsoftJson(options =>
                {
                    options.SerializerSettings.ContractResolver = new DefaultContractResolver();
                    options.SerializerSettings.ReferenceLoopHandling =
                        Newtonsoft.Json.ReferenceLoopHandling.Ignore;
                });

            // ======= Swagger =======
            services.AddSwaggerGen(c =>
            {
                c.SwaggerDoc("v1", new OpenApiInfo { Title = "Admin.Api", Version = "v1" });
            });
        }

        public void Configure(IApplicationBuilder app, IWebHostEnvironment env)
        {
            app.UseDeveloperExceptionPage();

            // ======= Swagger =======
            app.UseSwagger();
            app.UseSwaggerUI(c =>
            {
                c.SwaggerEndpoint("/swagger/v1/swagger.json", "Admin.Api v1");
            });

            app.UseHttpsRedirection();

            app.UsePathBase("/api");


            app.UseRouting();


            // ======= CORS =======
            app.UseCors("AllowAll");

            app.UseCookiePolicy();

            app.UseHsts();
            app.UseHttpsRedirection();

            app.UseAuthentication();
            app.UseAuthorization();

            app.UseMiddleware(typeof(ErrorHandlingMiddleware));

            app.UseEndpoints(endpoints =>
            {
                endpoints.MapControllers();
            });
        }

        public static string GetDbPassword()
        {

            var client = SecretManagerServiceClient.Create();
            var secret = client.AccessSecretVersion(
                new SecretVersionName("207815243324", "dgt-gcp-pmo-mca-zehut-sqlpwd", "latest")
            );
            string password = secret.Payload.Data.ToStringUtf8();

            return password;
        }
    }
}
