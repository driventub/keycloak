# Pasos de ejecución con minikube

## 1. Iniciar minikube

```bash
minikube start --cpus=2 --memory=4096 --disk-size=20g
```

## 2. Reconstruir y recargar la imagen de Keycloak

Este flujo aplica cada vez que se modifica el `Dockerfile` o los temas de Keycloakify y hay que llevar los cambios a minikube.

1. Reconstruir la imagen de Docker

   ```bash
   cd ~/proyecto-demo-keycloak/keycloak
   docker build -f docker/Dockerfile -t keycloak-custom:1.0 .
   ```

2. Escalar el StatefulSet a 0 réplicas

   Es necesario porque minikube no permite borrar una imagen que un contenedor en ejecución está usando (`docker rmi` falla con `must force` / `container ... is using its referenced image`).

   ```bash
   kubectl scale statefulset keycloak --replicas=0
   kubectl wait --for=delete pod/keycloak-0 pod/keycloak-1 --timeout=60s
   ```

3. Borrar la imagen vieja cacheada dentro de minikube

   ```bash
   minikube image rm keycloak-custom:1.0
   ```

4. Cargar la imagen nueva (mismo tag) en minikube

   ```bash
   minikube image load keycloak-custom:1.0
   ```

5. Volver a escalar a 2 réplicas

   ```bash
   kubectl scale statefulset keycloak --replicas=2
   kubectl wait --for=condition=Ready pod/keycloak-0 --timeout=180s
   kubectl wait --for=condition=Ready pod/keycloak-1 --timeout=180s
   ```

## 3. Migración de la base de datos: Postgres → SQL Server

Pasos seguidos para reemplazar Postgres por SQL Server como base de datos de Keycloak.

1. Desplegar SQL Server

   ```bash
   kubectl apply -f k8s/mssql-deployment.yml -f k8s/mssql-service.yml
   kubectl apply -f k8s/mssql-init-job.yml
   kubectl wait --for=condition=complete job/mssql-init-job --timeout=120s
   ```

2. Aplicar el StatefulSet actualizado (con las variables de entorno apuntando a `mssql` en vez de `postgres`)

   ```bash
   kubectl apply -f k8s/keycloak-statefulset.yml
   kubectl rollout restart statefulset/keycloak
   kubectl rollout status statefulset/keycloak
   ```

3. Verificar que los pods arrancaron bien y conectan a SQL Server

   ```bash
   kubectl get pods -A
   ```

4. Confirmar en el navegador que los temas `poc-tailwind-mui` y `poc-mui-only` aparecen en el selector de temas (junto a `mytheme`) antes de borrar nada.

5. Recién ahora, retirar Postgres (con Keycloak ya funcionando de verdad sobre SQL Server):

   ```bash
   kubectl get deployments,services,pvc
   ```

   Corré esto primero para confirmar el nombre exacto de los recursos de Postgres.

   ```bash
   kubectl delete deployment postgres
   kubectl delete service postgres
   ```

## 4. Acceder a Keycloak

```bash
kubectl port-forward svc/keycloak 8080:8080
```
