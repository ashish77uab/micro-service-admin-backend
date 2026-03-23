# BASE STAGE
FROM public.ecr.aws/docker/library/node:18-alpine AS base

# Install necessary dependencies for both stages
RUN apk add --no-cache make tini

# Set working directory and user
WORKDIR /home/node/app
RUN chown -R node:node /home/node/app

# Set environment variables
ARG PORT=80
ENV PORT=$PORT

# STAGE 1: BUILD
FROM base AS builder

# Install dev system dependencies
RUN apk add --no-cache git build-base python3 gcc

# Copy package.json and install dependencies
COPY package*.json ./
RUN npm i
RUN npm rebuild bcrypt --build-from-source

# Copy source code and build
COPY . .
RUN make build

# STAGE 2: PRODUCTION
FROM base AS production

# Enable Nodejs Production Mode
ENV NODE_ENV=production

# Copy files from the builder stage
COPY --from=builder /home/node/app/package*.json ./
COPY --from=builder /home/node/app/node_modules ./node_modules/
COPY --from=builder --chown=node:node /home/node/app/dist ./dist
COPY --from=builder /home/node/app/.sequelizerc ./

# Remove prepare script and dev dependencies
RUN npm pkg delete scripts.prepare \
  npm ci --omit=dev

# Switch User
USER node

# Set entrypoint and command
ENTRYPOINT ["/sbin/tini", "--"]
CMD ["node", "dist/index.js"]
