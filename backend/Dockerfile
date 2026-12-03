# Stage 1: build the jar with the Maven wrapper
FROM eclipse-temurin:17-jdk AS build
WORKDIR /app

# Download dependencies first, so this layer is cached until pom.xml changes
COPY .mvn .mvn
COPY mvnw pom.xml ./
RUN ./mvnw -q dependency:go-offline

COPY src src
# The tests need their own database, so they are run outside Docker (./mvnw test)
RUN ./mvnw -q package -DskipTests

# Stage 2: run the jar with only a Java runtime (smaller image, no build tools)
FROM eclipse-temurin:17-jre
WORKDIR /app
COPY --from=build /app/target/backend-0.0.1-SNAPSHOT.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
