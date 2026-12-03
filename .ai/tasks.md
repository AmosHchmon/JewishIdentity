# Active Tasks & Backlog: MCA-Zehut

## Open Questions
* [ ] **Secret Hygiene**: Are the Azure Storage connection strings and MS Graph Client Secrets in `appsettings.json` development-only credentials or production credentials that need rotation into GCP Secret Manager?
* [ ] **Testing Strategy**: Are there existing unit/integration tests running outside this solution, or should a `.NET` xUnit/NUnit test project and Karma frontend test workflow be established?
* [ ] **Redundant Projects**: Is `Identity.Api` intended to replace `Admin.Api` in the future, or is it an orphaned template project that can be removed from `IdentityFull.sln`?

## Discovered Issues
* [!] **Hardcoded Secrets in Source Control**: `Admin.Api/appsettings.json` contains Azure Storage Account Key and Microsoft Graph ClientSecret values in plaintext.
* [!] **Deprecation Warnings / Legacy Node Options**: `AdminIdentity` package scripts use `NODE_OPTIONS=--openssl-legacy-provider` and TSLint, indicating out-of-date tooling that will require migration.
* [!] **Lack of Automated Test Execution in Pipeline**: `azure-pipelines.yml` directly builds Docker images and deploys without running `dotnet test` or `ng test` steps beforehand.

## Improvement Opportunities
1. **CI/CD Quality Gates**: Add automated test execution (`dotnet test` and `ng test`) to `azure-pipelines.yml` before image push.
2. **Configuration Security**: Externalize all sensitive keys (Azure Storage, MS Graph, JWT Secret) to GCP Secret Manager alongside `dgt-gcp-pmo-mca-zehut-sqlpwd`.
3. **Database Migration Strategy**: Standardize EF Core Migrations or DB deployment scripts instead of direct connection string manipulations.
4. **Angular Modernization**: Upgrade `AdminIdentity` (TSLint to ESLint) and align Angular versions across `AdminIdentity` (v15) and `IdentityApp` (v13).

## Future Work Items
* [ ] Perform security audit on secret handling across all environments.
* [ ] Clean up solution file (`IdentityFull.sln`) to remove empty/stub projects (`Services`, `Identity.Api`).
* [ ] Document API endpoints in Postman/OpenAPI format.
* [ ] Setup local Docker Compose environment for full offline testing.
