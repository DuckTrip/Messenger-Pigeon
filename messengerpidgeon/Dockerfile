# Start the image
# Build jar and place it in app folder
FROM eclipse-temurin:21-jre-alpine AS build
WORKDIR /app
COPY . .
RUN ./mvnw clean package -DskipTests

# Run the app made
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
COPY --from=build /app/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-Xmx350m", "Xms256m", "-jar", "app.jar"]
