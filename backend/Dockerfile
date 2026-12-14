FROM node:20-bookworm-slim

WORKDIR /app

# Install system dependencies required by Prisma
RUN apt-get update && \
    apt-get install -y openssl ca-certificates && \
    rm -rf /var/lib/apt/lists/*

# Copy dependency files
COPY package.json package-lock.json ./

# Copy Prisma schema
COPY prisma ./prisma

# Install dependencies with detailed logs
RUN npm ci --include=dev --foreground-scripts

# Copy backend source code
COPY . .

# Generate Prisma Client and validate backend
RUN npm run build

# Production environment
ENV NODE_ENV=production

EXPOSE 5000

# Start backend server
CMD ["npm", "start"]
