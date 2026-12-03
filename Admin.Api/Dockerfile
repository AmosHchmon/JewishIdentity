#See https://aka.ms/customizecontainer to learn how to customize your debug container and how Visual Studio uses this Dockerfile to build your images for faster debugging.

#FROM mcr.microsoft.com/dotnet/aspnet:6.0 AS base
#WORKDIR /app
#EXPOSE 80
#EXPOSE 443
#
#FROM mcr.microsoft.com/dotnet/sdk:6.0 AS build
#ARG BUILD_CONFIGURATION=Release
#WORKDIR /src
#COPY ["Admin.Api/Admin.Api.csproj", "Admin.Api/"]
#COPY ["Core/Core.csproj", "Core/"]
#COPY ["Identity.Services/Identity.Services.csproj", "Identity.Services/"]
#COPY ["DataModel/DataModel.csproj", "DataModel/"]
#RUN dotnet restore "./Admin.Api/Admin.Api.csproj"
#COPY . .
#WORKDIR "/src/Admin.Api"
#RUN dotnet build "./Admin.Api.csproj" -c $BUILD_CONFIGURATION -o /app/build
#
#FROM build AS publish
#ARG BUILD_CONFIGURATION=Release
#RUN dotnet publish "./Admin.Api.csproj" -c $BUILD_CONFIGURATION -o /app/publish /p:UseAppHost=false
#
#FROM base AS final
#WORKDIR /app
#COPY --from=publish /app/publish .
#ENTRYPOINT ["dotnet", "Admin.Api.dll"]

# Stage 1: Build the .NET application
# This uses the .NET SDK image to build and publish the application
FROM mcr.microsoft.com/dotnet/sdk:6.0 AS build
WORKDIR /src

# Copy project files and restore dependencies
# This leverages Docker's layer caching to speed up builds
# and only re-runs the restore if the project files change.
COPY ["Admin.Api/Admin.Api.csproj", "Admin.Api/"]
COPY ["Core/Core.csproj", "Core/"]
COPY ["Identity.Services/Identity.Services.csproj", "Identity.Services/"]
COPY ["DataModel/DataModel.csproj", "DataModel/"]
RUN dotnet restore "Admin.Api/Admin.Api.csproj"

# Copy the rest of the source code
COPY . .
WORKDIR "/src/Admin.Api"

# Build and publish the application
FROM build AS publish
ARG BUILD_CONFIGURATION=Release
RUN dotnet publish "Admin.Api.csproj" -c $BUILD_CONFIGURATION -o /app/publish /p:UseAppHost=false

# Stage 2: Create the final production image
# This uses a lean ASP.NET Core runtime image
FROM mcr.microsoft.com/dotnet/aspnet:6.0 AS final
WORKDIR /app

# Cloud Run expects the application to listen on port 8080
# The EXPOSE instruction is for documentation purposes but is good practice
EXPOSE 8080

# Copy the published output from the publish stage
COPY --from=publish /app/publish .

# Set the port dynamically for Kestrel
ENV ASPNETCORE_URLS=http://+:8080

# Define the entry point for the application
ENTRYPOINT ["dotnet", "Admin.Api.dll"]