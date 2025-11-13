# Dockerfile
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package.json for dependencies
COPY package.json ./
RUN npm ci --only=production

# Copy Next.js build and public folder
COPY .next ./.next
COPY public ./public
COPY next.config.js ./next.config.js

EXPOSE 3000

# Start the Next.js production server
CMD ["npx", "next", "start", "-p", "3000"]
