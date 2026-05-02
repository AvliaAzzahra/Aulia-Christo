# Next.js Dockerfile for local development
FROM node:20-alpine

WORKDIR /app

# Install dependencies first for caching
COPY package*.json ./
RUN npm install --verbose 2>&1 | tail -20

# Copy the rest of the application
COPY . .

# Expose standard Next.js port
EXPOSE 3000

CMD ["npm", "run", "dev"]
