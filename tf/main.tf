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

    { name = "postgresql.enabled", value = "false" },

    { name = "image.registry", value = "docker.io" },
    { name = "image.repository", value = "bitnamilegacy/keycloak" },

    { name = "externalDatabase.host", value = "mssql" },
    { name = "externalDatabase.port", value = "1433" },
    { name = "externalDatabase.user", value = "sa" },
    { name = "externalDatabase.password", value = "Keycloak_2026!" },
    { name = "externalDatabase.database", value = "keycloak" },

    { name = "extraEnvVars[0].name", value = "KC_DB" },
    { name = "extraEnvVars[0].value", value = "mssql" },
    { name = "extraEnvVars[1].name", value = "KC_DB_URL" },
    { name = "extraEnvVars[1].value", value = "jdbc:sqlserver://mssql:1433;databaseName=keycloak;encrypt=false" },
    { name = "externalDatabase.schema", value = "dbo" },
  ]

  depends_on = [kubernetes_job.mssql_init_db]
}
