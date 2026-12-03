# System Architecture: MCA-Zehut

> **Status**: Phase 2 of the API separation is implemented (Identity.Api created, IdentityApp repointed). The original IdentityApp-related controllers are **intentionally still present in Admin.Api** as a temporary fallback until cleanup is approved (see "Migration Status").

## System Overview
MCA-Zehut is a containerized solution made of **two independent ASP.NET Core 6 Web APIs**, **two Angular frontends**, shared class libraries, one SQL Server database and Google Cloud / Azure integrations. Each frontend talks to exactly one API.

```mermaid
flowchart TD
  subgraph CloudRun["GCP Cloud Run (me-west1) - four independently deployed services"]
    AI["admin-identity<br/>AdminIdentity Angular 15 (nginx)"]
    AP["app-identity<br/>IdentityApp Angular 13 PWA (nginx)"]
    AA["admin-api<br/>Admin.Api (.NET 6)"]
    IA["identity-api<br/>Identity.Api (.NET 6)"]
  end
  AI -->|HTTPS/JSON, JWT| AA
  AP -->|HTTPS/JSON, JWT| IA
  AA --> IS["Identity.Services (business logic)"]
  IA --> IS
  AA --> CORE["Core (helpers, config, notifications)"]
  IA --> CORE
  IS --> DM["DataModel (EF Core 6, IdentityContext)"]
  DM --> SQL[("SQL Server")]
  AA -.->|SQL password| GSM["GCP Secret Manager"]
  IA -.->|SQL password| GSM
  AA --> AZ["Azure Blob Storage / MS Graph"]
  IA --> GW["Notification API Gateway (OTP SMS/Email)"]
  AA --> GW
```

## Components & Responsibilities

| Component | Technology | Primary Responsibility |
|---|---|---|
| `AdminIdentity` | Angular 15 | Administrative portal (projects, suppliers, users, lists, peak events, financial, project-manager screens). Calls **only Admin.Api**. |
| `IdentityApp` | Angular 13, Service Worker (PWA) | Field portal for coordinators/inspectors. Calls **only Identity.Api**. |
| `Admin.Api` | ASP.NET Core 6 | REST API for AdminIdentity: `Admin`, `Common`, `Financial`, `Planning`, `Supplier` controllers (plus, *temporarily*, the legacy `Mobile` controller and IdentityApp-facing `Account` / `List` endpoints). JWT, explicit-origin CORS, Swagger, error middleware. |
| `Identity.Api` | ASP.NET Core 6 | REST API for IdentityApp only: `Account` (send-otp, verify-otp, profile), `Mobile` (activity reporting/planning for field users), `List` (listItem, cities). Own `Startup`, JWT validation, CORS, policy, error middleware, Swagger, Serilog, Dockerfile. |
| `Identity.Services` | .NET 6 library | Shared domain/business logic (`AccountService`, `CoordinatorService`, `AccessPermissionsService`, `ListService`, ...). **Not duplicated.** |
| `Core` | .NET 6 library | Shared config models, helpers, `NotificationService` (OTP via API gateway), `EmailHandler`, role/claim constants. |
| `DataModel` | EF Core 6 | `IdentityContext` and entities. Single schema shared by both APIs (no schema change). |
| `Services` | .NET library | Legacy empty placeholder, not referenced. |

## Controller / Endpoint Ownership

| Controller / endpoint | Admin.Api | Identity.Api | Consumer |
|---|---|---|---|
| `Mobile` (all 8 endpoints, `[Authorize]`) | legacy copy retained (temporary) | **owner** | IdentityApp |
| `Account`: `POST send-otp`, `POST verify-otp`, `GET profile` | retained | **owner** | IdentityApp (Admin copy: legacy/fallback) |
| `Account`: `GET {mail}/{otp}`, `GET otp/{mail}/{username}`, `GET otp/phone/{phone}`, `GET GetIapToken` | retained | not exposed | not used by IdentityApp |
| `List`: `GET listItem`, `GET cities` | `[Authorize(Roles=Admin)]` (AdminIdentity) | policy `FieldPortalUser` | both frontends (each on its own API) |
| `List`: all other endpoints | owner | not exposed | AdminIdentity |
| `Activity`, `Member`, `PeakEvent`, `Project`, `Supplier`, `SupplierConnection`, `ProjectManager`, `Financial`, `File`, `DbConfig` | owner | not exposed | AdminIdentity / ops |

## Authentication & Authorization
* **One token format, two validators.** `AccountService.CreateToken` (shared) issues the HS256 JWT with role claim(s) plus `ClaimId` and `RoleId`. Both APIs validate with identical parameters (issuer, audience, signing key, zero clock skew) from the same `Authorization` configuration section. A token issued by either API is accepted by the other.
* **Signing key is not in Identity.Api source.** `Authorization:SecurityKey` must be provided at runtime (`Authorization__SecurityKey`, user-secrets in dev) and must equal Admin.Api's key. Identity.Api fails fast at startup if it is missing.
* **Roles** (claims from `Core.Helpers.Role`): Admin, ProjectManager, Coordinator, Inspector, Accountant.
* **Identity.Api policy `FieldPortalUser`** (`Identity.Api/Security/Policies.cs`): authenticated + role in {Coordinator, Inspector, ProjectManager, Admin}. Applied to `ListController`. Accountants and role-less tokens get 403. `Mobile` keeps the original `[Authorize]` (data scoping is done per member via access-permission lists / Inspector branch) and `Account` keeps the original anonymous OTP endpoints / `[Authorize]` profile.
* OTP flow (`send-otp` -> gateway delivery -> `verify-otp` -> JWT) is unchanged. The legacy `GET otp/{mail}/{username}` endpoint, which returns the OTP in its response body, is deliberately **not** exposed by Identity.Api.

## CORS
Both APIs use explicit origins from `Cors:AllowedOrigins` (array) - no wildcard (a `*` entry aborts startup), no credentials, headers/methods limited to what the frontends use.
* Development defaults live in `appsettings.Development.json` (`localhost:4500` AdminIdentity, `localhost:5500`/`4200` IdentityApp).
* Staging/Production origins are **not committed**: set `Cors__AllowedOrigins__0`, `Cors__AllowedOrigins__1`, ... on each Cloud Run service. An empty list denies all cross-origin browser calls.
* During the transition Admin.Api's list must also include the IdentityApp origin, so the fallback keeps working; remove it at cleanup.

## Data Flow
1. **Backoffice**: AdminIdentity -> Admin.Api controllers -> `Identity.Services` -> `IdentityContext` -> SQL.
2. **Field coordinators**: IdentityApp -> Identity.Api (`Account` for OTP login, then `Mobile`/`List` with bearer token) -> `Identity.Services` -> `IdentityContext` -> SQL.
3. **Secrets**: in non-Development environments each API reads the SQL password from GCP Secret Manager (`GcpSecretManager:ProjectNumber` / `:SqlPasswordSecret` override the defaults) and appends it to `ConnectionStrings:IdentityDbConfig`.

## Deployment
| Cloud Run service | Image (Artifact Registry `mca-zehut-repo-dev`) | Dockerfile / context | Pipeline job |
|---|---|---|---|
| `admin-identity` | `admin-identity` | `AdminIdentity/Dockerfile`, ctx `AdminIdentity` | `build` (unchanged) |
| `admin-api` | `admin-api` | `Admin.Api/Dockerfile`, ctx repo root | `build` (unchanged) |
| `identity-api` | `identity-api` | `Identity.Api/Dockerfile`, ctx repo root | `identity_api` |
| `app-identity` | `app-identity` | `IdentityApp/Dockerfile`, ctx `IdentityApp`, build-arg `IDENTITY_API_URL` | `identity_app` |

* All four use `--ingress internal` (existing convention), region `me-west1`, and the existing Workload Identity Federation login (shared template `pipelines/templates/gcp-wif-login.yml`; the original `build` job keeps its inline login).
* The pipeline only rolls out images. **One-time provisioning of the `identity-api` service (not automated, not yet performed)**: runtime service account with Secret Manager access to the SQL password secret (and egress to the SQL Server and the notification gateway, same VPC connector/network as `admin-api`), env vars `ASPNETCORE_ENVIRONMENT`, `Authorization__SecurityKey` (from a secret, same value as admin-api), `Authorization__Issuer/Audience` if they differ, `SmsGateway__ClientId` / `SmsGateway__ClientSecret` (from secrets), `Cors__AllowedOrigins__N`.
* IdentityApp needs the Identity.Api base URL at image build time: define pipeline variable `identityApiUrl` (https, trailing `/`). The Docker build fails if it is absent or malformed. The URL is **not hardcoded** anywhere; it must be confirmed from the real Cloud Run/ingress setup (the browser must be able to reach it the same way it reaches admin-api today).

## Migration Status
* Done: Identity.Api implemented, IdentityApp repointed (`environment.ts` -> `https://localhost:44377/`, `environment.prod.ts` -> build-arg placeholder), CORS made explicit in both APIs, Dockerfile + pipeline jobs added.
* Pending (needs explicit approval): cleanup of Admin.Api (remove the `Mobile` controller, the IdentityApp-only `Account` endpoints and the IdentityApp origins from CORS). `List` endpoints stay in Admin.Api because AdminIdentity uses them.

## External Integrations
* **Google Cloud Platform (GCP)**: Cloud Run, Artifact Registry (`me-west1-docker.pkg.dev/dgt-gcp-pmo-mca-zehut-dev/mca-zehut-repo-dev`), Secret Manager (`dgt-gcp-pmo-mca-zehut-sqlpwd`), Workload Identity Federation (`pmozehutdevops` / `azure-devops-provider`, SA `dev-sa-crun-zehut@...`).
* **Azure / Microsoft**: Azure Blob Storage (Admin.Api only - file upload/download), Microsoft Graph (mail).
* **Notification API Gateway**: OTP delivery by SMS/Email (`SmsGateway` section) - used by both APIs.

## Important Dependencies
* **Backend**: .NET 6.0 SDK, `Microsoft.EntityFrameworkCore.SqlServer` 6.0.x, `Google.Cloud.SecretManager.V1` 2.7.0, `Serilog.AspNetCore` 6.0.0, AutoMapper DI 8.1.1, `Microsoft.AspNetCore.Authentication.JwtBearer` 6.0.0.
* **Frontend**: `AdminIdentity`: Angular 15.2.10, Node 18, RxJS 6.5.4, Angular Material 11.0.2. `IdentityApp`: Angular 13.1.0, Node 18, RxJS 6.5.4, Angular Material 13.1.1.
