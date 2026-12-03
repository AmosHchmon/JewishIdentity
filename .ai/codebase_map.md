# Codebase Map: MCA-Zehut

## Directory Structure Overview

```
deploy-cloud/
├── .ai/                       # AI Agent context and architecture documentation
├── .vs/                       # Visual Studio IDE configuration
├── Admin.Api/                 # ASP.NET Core 6 REST API project
│   ├── Config/                # API configuration wrappers
│   ├── Controllers/           # REST API Endpoints (Admin, Common, Financial, Mobile, Planning, Supplier)
│   ├── DB/                    # Database script/migration helpers
│   ├── Helpers/               # Local helper classes
│   ├── Middleware/            # Custom HTTP Middlewares (ErrorHandlingMiddleware)
│   ├── Properties/            # Launch settings
│   ├── ViewModel/             # Data transfer objects & request models
│   ├── Dockerfile             # Multi-stage Dockerfile for .NET API Cloud Run container
│   ├── Program.cs             # Application main entry point & Serilog setup
│   └── Startup.cs             # Dependency Injection, Middleware, Auth, and Secret Manager logic
├── AdminIdentity/             # Angular 15 Administrative Backoffice Application
│   ├── src/                   # Angular source code (components, services, modules)
│   ├── Dockerfile             # Multi-stage Dockerfile (Node build -> Nginx Alpine)
│   ├── nginx.conf.template    # Nginx reverse proxy template with $PORT substitution
│   └── package.json           # Angular 15 dependencies and scripts
├── IdentityApp/               # Angular 13 Coordinator/Mobile PWA Application
│   ├── src/                   # Angular PWA source code
│   ├── Dockerfile             # Multi-stage Dockerfile (Node build -> Nginx Alpine)
│   ├── nginx.conf.template    # Nginx reverse proxy template with $PORT substitution
│   └── package.json           # Angular 13 dependencies and scripts
├── Core/                      # Shared .NET 6 Core Library
│   ├── Config/                # Configuration POCO classes (Auth, Storage, Azure, Email)
│   ├── Helpers/               # Shared utilities (EmailHandler, ExcelHelper, FileHelper, StorageHelper)
│   ├── Model/                 # Common Models (AppResponse, FileResult, ExcelModel)
│   └── Resources/             # Localization resources (UserMessage.resx)
├── DataModel/                 # Entity Framework Core 6 Data Layer
│   ├── Abstract/              # Base entity interfaces/classes
│   ├── Entities/              # 19 Database Entities (Project, Supplier, Activity, Member, etc.)
│   ├── QueryEntity/           # Custom SQL view/query projection models
│   └── IdentityContext.cs     # EF Core DbContext definition & key relationships
├── Identity.Services/         # Domain Business Logic Layer
│   └── DbServices/            # Domain Services (Admin, Common, Financial, Mobile, Plan, Supplier)
├── Identity.Api/              # ASP.NET Core Web API template project (Stub)
├── Services/                  # Empty wrapper project placeholder
├── MCA-Zehut.git/             # Local git history / sub-repo reference
├── azure-pipelines.yml        # CI/CD Azure DevOps Pipeline (WIF + GCP Artifact Registry + Cloud Run)
├── IdentityFull.sln           # Visual Studio 2019+ Solution file
└── README.md                  # Project README (Template format)
```

## Key Files & Entry Points

| Entry Point / Key File | Path | Description |
|---|---|---|
| **API Entry Point** | [`Admin.Api/Program.cs`](file:///c:/Users/hchmo/source/repos/deploy-cloud/Admin.Api/Program.cs) | Program initialization and Serilog logging bootstrap. |
| **API Startup & DI** | [`Admin.Api/Startup.cs`](file:///c:/Users/hchmo/source/repos/deploy-cloud/Admin.Api/Startup.cs) | Service registration, JWT Auth, Secret Manager DB password fetch, DbContext setup. |
| **Database Context** | [`DataModel/IdentityContext.cs`](file:///c:/Users/hchmo/source/repos/deploy-cloud/DataModel/IdentityContext.cs) | EF Core 6 DbContext registering entity sets and keys. |
| **CI/CD Pipeline** | [`azure-pipelines.yml`](file:///c:/Users/hchmo/source/repos/deploy-cloud/azure-pipelines.yml) | Azure DevOps build & deployment pipeline to GCP Cloud Run via WIF. |
| **Admin Web Entry** | [`AdminIdentity/src/main.ts`](file:///c:/Users/hchmo/source/repos/deploy-cloud/AdminIdentity/src/main.ts) | Angular 15 client bootstrapper for backoffice portal. |
| **Mobile Web Entry** | [`IdentityApp/src/main.ts`](file:///c:/Users/hchmo/source/repos/deploy-cloud/IdentityApp/src/main.ts) | Angular 13 PWA client bootstrapper for coordinator portal. |
| **API Dockerfile** | [`Admin.Api/Dockerfile`](file:///c:/Users/hchmo/source/repos/deploy-cloud/Admin.Api/Dockerfile) | Container build spec targeting port 8080 for Cloud Run. |

## Major Modules & Responsibilities
* **Controllers (`Admin.Api/Controllers/`)**:
  * `Admin/`: Management endpoints for Activities, Peak Events, Projects, Suppliers, Members, and Lists.
  * `Planning/`: `SupplierConnectionController` managing supplier-project connection rules and conditions.
  * `Supplier/`: `ProjectManagerController` managing project manager activity stocks and supplier operations.
  * `Mobile/`: `MobileController` handling coordinator workflows.
  * `Financial/`: Financial reporting endpoints.
  * `Common/`: Authentication (`AccountController`), DB config (`DbConfigController`), and File uploads (`FileController`).

* **Domain Services (`Identity.Services/DbServices/`)**:
  * `ActivityStockService`: Stock creation and inventory management for suppliers.
  * `SupplierConnectionService`: Business logic for connection agreements between suppliers and projects.
  * `CoordinatorService`: Workflow service for field coordinators.
  * `ProjectManagerService`: Management logic for assigned project managers.
  * `AccessPermissionsService`: Permission checks and role authorization.

## Areas Requiring Further Investigation
1. **Unused / Stub Projects**: `Identity.Api` and `Services` projects appear to be unused stubs or legacy templates; verify whether they should be retained or removed.
2. **`MCA-Zehut.git/` Directory**: Investigate if `MCA-Zehut.git/` is a nested git repository or legacy artifact.
3. **Hardcoded Secrets in `appsettings.json`**: `appsettings.json` contains active-looking Microsoft Graph Client Secret and Azure Storage Connection String keys; recommend moving to GCP Secret Manager or environment variables.
4. **Integration Test Suite**: No explicit automated unit/integration test projects (`.Tests`) were found in the Visual Studio solution file (`IdentityFull.sln`).
