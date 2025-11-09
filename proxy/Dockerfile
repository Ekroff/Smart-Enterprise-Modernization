# Use the official NGINX image with Lua support
FROM openresty/openresty:alpine

# Install curl for health checks
RUN apk add --no-cache curl

# Remove the default nginx configuration
RUN rm /etc/nginx/conf.d/default.conf

# Copy our custom nginx configuration
COPY nginx.conf /usr/local/openresty/nginx/conf/nginx.conf

# Create directory for dynamic configuration
RUN mkdir -p /etc/nginx/conf.d/dynamic

# Expose ports
EXPOSE 80 443 8080 8081

# Start nginx
CMD ["/usr/local/openresty/bin/openresty", "-g", "daemon off;"]