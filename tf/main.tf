# keycloak.tf
resource "helm_release" "keycloak" {
  name             = "keycloak"
  repository       = "oci://registry-1.docker.io/bitnamicharts"
  chart            = "keycloak"
  namespace        = "keycloak"
  create_namespace = true
  timeout          = 600

  set = [
    { name = "auth.adminUser", value = var.admin_user },
    { name = "auth.adminPassword", value = var.admin_password },

    { name = "postgresql.enabled", value = "true" },
    { name = "postgresql.auth.password", value = var.db_password },
    { name = "postgresql.image.registry", value = "docker.io" },
    { name = "postgresql.image.repository", value = "bitnamilegacy/postgresql" },

    { name = "image.registry", value = "docker.io" },
    { name = "image.repository", value = "bitnamilegacy/keycloak" },
  ]
}
