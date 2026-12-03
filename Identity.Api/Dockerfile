# Identity.Api - serves exclusively the IdentityApp (field coordinators PWA).
# Build context: repository root  (docker build -f Identity.Api/Dockerfile .)

# Stage 1: Build the .NET application
FROM mcr.microsoft.com/dotnet/sdk:6.0 AS build
WORKDIR /src

# Copy project files first so the restore layer is cached
COPY ["Identity.Api/Identity.Api.csproj", "Identity.Api/"]
COPY ["Core/Core.csproj", "Core/"]
COPY ["Identity.Services/Identity.Services.csproj", "Identity.Services/"]
COPY ["DataModel/DataModel.csproj", "DataModel/"]
RUN dotnet restore "Identity.Api/Identity.Api.csproj"

# Copy the rest of the source code
COPY . .
WORKDIR "/src/Identity.Api"

FROM build AS publish
ARG BUILD_CONFIGURATION=Release
RUN dotnet publish "Identity.Api.csproj" -c $BUILD_CONFIGURATION -o /app/publish /p:UseAppHost=false

# Stage 2: Final lean runtime image
FROM mcr.microsoft.com/dotnet/aspnet:6.0 AS final
WORKDIR /app

# Cloud Run expects the application to listen on port 8080
EXPOSE 8080

COPY --from=publish /app/publish .

ENV ASPNETCORE_URLS=http://+:8080

ENTRYPOINT ["dotnet", "Identity.Api.dll"]
