# Project Context: MCA-Zehut (Jewish Identity Management System)

## Project Summary
**MCA-Zehut** (Jewish Identity Management System) is an enterprise web system built for the Israeli Prime Minister's Office (PMO) / Ministry of Community Affairs (MCA). It provides centralized administrative management, coordinator workflow automation, activity tracking, supplier connection management, and financial reporting for government-sponsored community Jewish identity programs across municipalities.

## Business Goals
* **Program & Project Management**: Manage government projects, budget connections, and supplier allocation for local community programs.
* **Supplier & Activity Stock Management**: Allow registered suppliers to publish activity templates ("stock"), track connections, and fulfill activity requests.
* **Field Execution & Coordination**: Enable field coordinators to sign up, request activities for local projects, manage execution details, and record activity completions.
* **Financial Reporting & Verification**: Provide transparent reporting for actual activity costs, financial approvals, and audit trails.
* **Secure Access & Identity**: Provide role-based access control with OTP email verification, JWT authentication, and fine-grained permissions for admins, project managers, suppliers, and coordinators.

## Main Features
1. **Backoffice Administration (`AdminIdentity`)**:
   * Management of Projects, Suppliers, Supplier Connections, Peak Events, and System Lists.
   * Member management, access permission configuration, and user onboarding.
   * Reporting and Excel export/import capabilities.
2. **Coordinator/Mobile Web Portal (`IdentityApp`)**:
   * PWA web interface for field coordinators to view assigned projects, select activity stocks, submit activity execution conditions, and report activity completions.
3. **Core Backend Services (`Admin.Api`, `Identity.Api` & `Identity.Services`)**:
   * `Admin.Api` serves AdminIdentity (Admin, Supplier, Planning, Financial, Common domains); `Identity.Api` serves IdentityApp (OTP login, Mobile, reference lists). Both share `Identity.Services`, `Core`, `DataModel` and the same database/JWT configuration.
   * Passwordless/OTP authentication (SMS/Email via notification API gateway).
   * Dynamic DB secret retrieval via GCP Secret Manager.
   * Cloud storage integration (Azure Blob Storage, Admin.Api only).

## Important Constraints
* **Deployment Target**: Google Cloud Platform (GCP) Cloud Run in region `me-west1` with internal ingress.
* **CI/CD pipeline**: Azure DevOps OIDC token exchange via GCP Workload Identity Pool (`pmozehutdevops`) & Provider (`azure-devops-provider`).
* **Database**: Microsoft SQL Server connection string stored in `appsettings.json` with database password dynamically retrieved from GCP Secret Manager (`dgt-gcp-pmo-mca-zehut-sqlpwd`) in Staging/Production environments.
* **Frontend Compatibility**: `AdminIdentity` uses Angular 15 with legacy OpenSSL options for Node 18, `IdentityApp` uses Angular 13 with PWA Service Worker.

## Key Architectural Concepts
* **Layered Architecture**: ASP.NET Core 6 Web APIs (`Admin.Api`, `Identity.Api`) -> Service Layer (`Identity.Services`) -> Shared Utilities/Config (`Core`) -> Data Access Layer (`DataModel` EF Core).
* **Multi-Client / Multi-API Architecture**: `AdminIdentity` -> `Admin.Api` only; `IdentityApp` -> `Identity.Api` only. Four independently deployed Cloud Run services (`admin-identity`, `app-identity`, `admin-api`, `identity-api`). See `architecture.md`.
* **Explicit CORS**: per-API `Cors:AllowedOrigins`; prod/staging origins supplied via environment variables, never wildcard.
* **Secret Injection at Runtime**: In non-development environments, database credentials are fetched on startup from GCP Secret Manager instead of hardcoding or static environment variables.
