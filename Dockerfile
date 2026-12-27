FROM node:24-alpine AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

# Installed before copying the code, so code changes reuse this layer
COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN BUILD_STANDALONE=1 npm run build

# The final image has only the built server and the packages it uses
FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 HOSTNAME=0.0.0.0 PORT=3000

COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static

USER node
EXPOSE 3000
# BLOGS_SERVICE_URL and USERS_SERVICE_URL must be set when the container runs
CMD ["node", "server.js"]
