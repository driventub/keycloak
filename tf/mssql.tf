resource "kubernetes_deployment" "mssql" {
  metadata {
    name      = "mssql"
    namespace = "keycloak"
    labels    = { app = "mssql" }
  }

  spec {
    replicas = 1
    selector {
      match_labels = { app = "mssql" }
    }
    template {
      metadata {
        labels = { app = "mssql" }
      }
      spec {
        container {
          name  = "mssql"
          image = "mcr.microsoft.com/mssql/server:2022-latest"

          env {
            name  = "ACCEPT_EULA"
            value = "Y"
          }
          env {
            name  = "MSSQL_PID"
            value = "Developer"
          }
          env {
            name  = "MSSQL_SA_PASSWORD"
            value = var.mssql_sa_password
          }

          port {
            name           = "mssql"
            container_port = 1433
          }

          volume_mount {
            name       = "mssql-data"
            mount_path = "/var/opt/mssql"
          }
        }

        volume {
          name = "mssql-data"
          empty_dir {}
        }
      }
    }
  }

  depends_on = [kubernetes_namespace.keycloak]
}

resource "kubernetes_service" "mssql" {
  metadata {
    name      = "mssql"
    namespace = "keycloak"
    labels    = { app = "mssql" }
  }
  spec {
    selector = { app = "mssql" }
    port {
      port        = 1433
      target_port = 1433
      protocol    = "TCP"
    }
    type = "ClusterIP"
  }
}

resource "kubernetes_namespace" "keycloak" {
  metadata {
    name = "keycloak"
  }
}

resource "kubernetes_job" "mssql_init_db" {
  metadata {
    name      = "mssql-init-db"
    namespace = "keycloak"
  }
  spec {
    backoff_limit = 10
    template {
      metadata {}
      spec {
        restart_policy = "OnFailure"
        container {
          name  = "init-db"
          image = "mcr.microsoft.com/mssql/server:2022-latest"

          env {
            name  = "MSSQL_SA_PASSWORD"
            value = var.mssql_sa_password
          }

          command = ["/bin/bash", "-c", <<-EOT
            until /opt/mssql-tools18/bin/sqlcmd -C -S mssql -U sa -P "$MSSQL_SA_PASSWORD" -Q "SELECT 1" > /dev/null 2>&1; do
              echo "waiting for mssql..."
              sleep 5
            done
            /opt/mssql-tools18/bin/sqlcmd -C -S mssql -U sa -P "$MSSQL_SA_PASSWORD" -Q "IF DB_ID('keycloak') IS NULL CREATE DATABASE keycloak"
          EOT
          ]
        }
      }
    }
  }

  wait_for_completion = true
  timeouts {
    create = "5m"
  }

  depends_on = [kubernetes_service.mssql, kubernetes_deployment.mssql]
}