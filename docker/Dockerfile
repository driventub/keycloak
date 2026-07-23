# Build stage: poc-tailwind-mui Keycloakify theme (built here so the final image doesn't need
# Node/Maven at runtime). Context is the repo root — see the build command in README/commands below.
FROM node:20 AS build-poc-tailwind-mui
RUN apt-get update && apt-get install -y --no-install-recommends maven && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY poc-tailwind-mui/package.json ./
RUN npm install
COPY poc-tailwind-mui/. .
RUN npm run build-keycloak-theme

# Build stage: poc-mui-only Keycloakify theme.
FROM node:20 AS build-poc-mui-only
RUN apt-get update && apt-get install -y --no-install-recommends maven && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY poc-mui-only/package.json ./
RUN npm install
COPY poc-mui-only/. .
RUN npm run build-keycloak-theme

FROM quay.io/keycloak/keycloak:26.7.0

ADD --chown=keycloak:keycloak --chmod=644 https://repo1.maven.org/maven2/com/microsoft/sqlserver/mssql-jdbc/12.8.1.jre11/mssql-jdbc-12.8.1.jre11.jar /opt/keycloak/providers/mssql-jdbc.jar


COPY --chown=keycloak:keycloak --chmod=644 --from=build-poc-tailwind-mui /app/dist_keycloak/keycloak-theme-for-kc-26.2-and-above.jar /opt/keycloak/providers/poc-tailwind-mui-theme.jar
COPY --chown=keycloak:keycloak --chmod=644 --from=build-poc-mui-only /app/dist_keycloak/keycloak-theme-for-kc-26.2-and-above.jar /opt/keycloak/providers/poc-mui-only-theme.jar

RUN /opt/keycloak/bin/kc.sh build --db=mssql --verbose
