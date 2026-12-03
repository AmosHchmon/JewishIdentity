# Persistent Agent Memory: MCA-Zehut

> **Note for AI Agents**: Read this file before starting any task on this repository. Update this file whenever important architecture details, conventions, or decisions are discovered. Keep documentation synchronized with codebase state.

---

## Working Rules
1. **Read AGENTS.md** before starting any task.
2. **Update AGENTS.md** when new architectural patterns, conventions, or dependencies are discovered.
3. **Keep documentation synchronized** with code changes.
4. **Record assumptions explicitly**.
5. **Prefer concise, high-density documentation** over verbose explanations.
6. **Avoid creating unnecessary files**.

---

## Project Summary
* **Name**: MCA-Zehut (Jewish Identity Program Management System)
* **Domain**: Government/Community project administration for Israeli PMO / Ministry of Community Affairs.
* **Core Functionality**: Managing public identity projects, suppliers, activity stock templates, field coordinators, peak events, and activity execution/financial reporting.

---

## Architecture Summary
Decoupled multi-client system:
* **Frontend Apps**: `AdminIdentity` (Angular 15 Backoffice) and `IdentityApp` (Angular 13 Field/PWA portal). Both containerized with Nginx Alpine serving on `$PORT`.
* **Backend REST APIs**: `Admin.Api` (serves `AdminIdentity`) and `Identity.Api` (serves `IdentityApp`), both ASP.NET Core 6, both reusing `Identity.Services` / `Core` / `DataModel`. Legacy IdentityApp controllers are still retained in `Admin.Api` pending cleanup approval (see `.ai/architecture.md`).
* **Data Store**: SQL Server database (`IdentityContext`). Dynamic password resolution from GCP Secret Manager in non-Dev environments.
* **Cloud Infrastructure**: GCP Cloud Run (`me-west1`), GCP Artifact Registry, Azure Storage Blobs, MS Graph OIDC / Email services.
* **CI/CD**: Azure Pipelines (`azure-pipelines.yml`) using OIDC + WIF (`pmozehutdevops`) for keyless deployment to GCP Cloud Run.

---

## Technology Stack
* **Backend**: C# 10 / .NET 6.0 (`Admin.Api`, `Identity.Services`, `Core`, `DataModel`)
* **ORM**: Entity Framework Core 6 (`Microsoft.EntityFrameworkCore.SqlServer`)
* **Frontend**: Angular 15 (`AdminIdentity`), Angular 13 (`IdentityApp`), TypeScript, RxJS, Sass, Bootstrap, Angular Material
* **Logging & Telemetry**: Serilog (`Serilog.AspNetCore`, `Serilog.Sinks.File`)
* **Authentication**: JWT Bearer (`Microsoft.AspNetCore.Authentication.JwtBearer`), OTP Email Auth (MS Graph / SMTP)
* **Cloud Services**: GCP Cloud Run, GCP Secret Manager, GCP Artifact Registry, Azure Blob Storage
* **CI/CD**: Azure DevOps Pipelines, Docker, Nginx Alpine

---

## Important Conventions
* **Environment Configurations**: `Admin.Api` uses `appsettings.{Environment}.json`. Secret keys for SQL in non-Dev environments are dynamically loaded from GCP Secret Manager `dgt-gcp-pmo-mca-zehut-sqlpwd`.
* **Container Ports**: API container listens on `8080` (`ASPNETCORE_URLS=http://+:8080`). Frontend containers listen on `$PORT` substituted by Nginx template.
* **Error Response Format**: Standardized JSON model `AppResponse` (`IsValid`, `Title`, `ErrorMessage`). Unhandled exceptions are caught by `ErrorHandlingMiddleware`.
* **Hebrew Business Terminology**:
  * `ספק` (Supplier)
  * `רכז` (Coordinator)
  * `מנהל פרויקט` (Project Manager)
  * `מלאי פעילויות` (Activity Stock)
  * `אירוע שיא` (Peak Event)
  * `דיווח פעילות` (Reported Activity)

---

## Critical Files
* [`azure-pipelines.yml`](file:///c:/Users/hchmo/source/repos/deploy-cloud/azure-pipelines.yml): CI/CD pipeline definition for WIF auth & Cloud Run deployment.
* [`Admin.Api/Startup.cs`](file:///c:/Users/hchmo/source/repos/deploy-cloud/Admin.Api/Startup.cs): API configuration, JWT auth, DI container, and Secret Manager logic.
* [`Admin.Api/Program.cs`](file:///c:/Users/hchmo/source/repos/deploy-cloud/Admin.Api/Program.cs): Entry point & Serilog logger bootstrapper.
* [`DataModel/IdentityContext.cs`](file:///c:/Users/hchmo/source/repos/deploy-cloud/DataModel/IdentityContext.cs): Primary EF Core DbContext and table mapping configuration.
* [`Admin.Api/Dockerfile`](file:///c:/Users/hchmo/source/repos/deploy-cloud/Admin.Api/Dockerfile): Multi-stage Dockerfile for ASP.NET Core API.
* [`AdminIdentity/Dockerfile`](file:///c:/Users/hchmo/source/repos/deploy-cloud/AdminIdentity/Dockerfile): Dockerfile for Angular 15 Admin backoffice.
* [`IdentityApp/Dockerfile`](file:///c:/Users/hchmo/source/repos/deploy-cloud/IdentityApp/Dockerfile): Dockerfile for Angular 13 Coordinator PWA portal.

---

## Known Issues
1. **Plaintext Secrets in Config**: Hardcoded Azure Storage key and MS Graph client secret present in `Admin.Api/appsettings.json`.
2. **Orphaned Solution Projects**: `Identity.Api` (template API stub) and `Services` (empty project) exist in solution without active role in CI/CD pipeline.
3. **No CI Pipeline Test Execution**: `azure-pipelines.yml` lacks automated unit/integration test steps.

---

## Active Tasks
* [ ] Verify environment secret storage and move hardcoded credentials in `appsettings.json` to GCP Secret Manager.
* [ ] Review `Identity.Api` and `Services` projects for potential cleanup.
* [ ] Establish automated unit test project for `.NET` backend services.

---

## Recent Discoveries
* **2026-11-18**: API separation Phase 2 done: `Identity.Api` implemented (Account send-otp/verify-otp/profile, Mobile, List listItem/cities; policy `FieldPortalUser`), IdentityApp repointed (prod URL injected via `IDENTITY_API_URL` Docker build-arg / pipeline var `identityApiUrl`), explicit CORS (`Cors:AllowedOrigins`) in both APIs, new pipeline jobs `identity_api` / `identity_app`. Admin.Api cleanup NOT done - awaiting explicit approval. Identity.Api needs `Authorization__SecurityKey` (same as Admin.Api) at runtime.
* **2026-08-05**: Re-enabled coordinator project invitation emails in `ProjectManagerController` (`AttachCoordinatorToProject` & `AddCoordinator`) using `INotificationService.SendEmailAsync` with HTML payload support (`isMessageTextHtml: true`) and updated `InviteCoordinatorMessage` configuration template.
* **2026-08-04**: Implemented Email OTP delivery via API Gateway (`/v2/send-email`), structured Gateway response handling (`GatewayResponseModel`), unified `INotificationService`, `AccountController` channel selection (`SMS`/`Email`), and `IdentityApp` UI channel toggle while preserving conditional SSL bypass in `Startup.cs`.
* **2026-07-30**: Implemented SMS Notification API Gateway OTP login flow (`ISmsNotificationService`, `SmsNotificationService`, `SmsGatewayConfiguration`, `AccountController.SendOtp`, and `AccountController.VerifyOtpLogin`) without modifying existing controller methods.
* **2026-07-30**: Initial repository scan and context setup completed. Identified GCP Cloud Run target architecture in `me-west1` and Workload Identity Federation (WIF) pipeline integration.
