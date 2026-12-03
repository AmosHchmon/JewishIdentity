# -------------------------------
# Stage 1: Build Angular
# -------------------------------
FROM node:18.15.0 AS build

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install --force

# Copy source code
COPY . .

# Build Angular for production
RUN npm run build -- --output-path=/app/dist/


# -------------------------------
# Stage 2: Serve with Nginx
# -------------------------------
FROM nginx:1.23.3-alpine

# Default PORT (Cloud Run overrides automatically)
ENV PORT=8080

# Copy nginx template
COPY nginx.conf.template /etc/nginx/conf.d/default.conf.template

# Copy built Angular app
COPY --from=build /app/dist/ /usr/share/nginx/html

# Expose port (for local runs; Cloud Run ignores this)
EXPOSE 8080

# Use envsubst to replace $PORT at runtime
CMD envsubst '$PORT' < /etc/nginx/conf.d/default.conf.template > /etc/nginx/conf.d/default.conf \
    && nginx -g 'daemon off;'
