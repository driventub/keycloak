FROM quay.io/keycloak/keycloak:26.7.0

# SQL Server support: the mssql-jdbc driver isn't bundled with Keycloak, it must be
# added to providers/ before the build step so Quarkus can pick it up.
ADD https://repo1.maven.org/maven2/com/microsoft/sqlserver/mssql-jdbc/12.8.1.jre11/mssql-jdbc-12.8.1.jre11.jar /opt/keycloak/providers/mssql-jdbc.jar

COPY themes/mytheme /opt/keycloak/themes/mytheme

RUN /opt/keycloak/bin/kc.sh build --db=mssql