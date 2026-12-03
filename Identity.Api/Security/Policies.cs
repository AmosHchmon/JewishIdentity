using Core.Helpers;

namespace Identity.Api.Security
{
    /// <summary>
    /// Explicit authorization policies for Identity.Api (consumed by IdentityApp only).
    /// Role names come from the existing JWT role claims (Core.Helpers.Role) - token format is unchanged.
    /// </summary>
    public static class Policies
    {
        /// <summary>
        /// Members who operate in the IdentityApp field portal: coordinators and inspectors
        /// (the two roles the mobile flows are built around), project managers (who are
        /// granted activity access through access-permission lists) and administrators.
        /// Accountants and any role without a claim are excluded.
        /// </summary>
        public const string FieldPortalUser = "FieldPortalUser";

        public static readonly string[] FieldPortalRoles =
        {
            Role.RoleCoordinator,
            Role.RoleInspector,
            Role.RoleProjectManager,
            Role.RoleAdmin
        };
    }
}
