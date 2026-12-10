FROM node:26-alpine

# Set working directory
WORKDIR /app

# 1. Copy package files first for Docker layer caching
COPY package*.json ./

# 2. Install only production dependencies
RUN npm ci --omit=dev

# 3. Copy source code and set ownership to non-root 'node' user
COPY --chown=node:node src ./src

# 4. Run as non-root user for security
USER node

EXPOSE 5000

# 5. Built-in health check hitting our /api/health endpoint
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://127.0.0.1:5000/api/health || exit 1

CMD ["node", "src/server.js"]