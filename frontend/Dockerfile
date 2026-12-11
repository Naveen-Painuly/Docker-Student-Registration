
# Use Node.js 26 Alpine as the base image
FROM node:26-alpine

# Set working directory inside the container
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install application dependencies
RUN npm ci --omit=dev

# Copy application source code
COPY . .

# Expose frontend port
EXPOSE 3000

# Start Express application
CMD ["node", "app.js"]
