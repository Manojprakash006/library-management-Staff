# Use the official Node.js image as the base
FROM node:16
# Set the working directory inside the container
WORKDIR /
# Copy package.json and package-lock.json
COPY package*.json ./
# Install dependencies
RUN npm install
# Copy the rest of the application code
COPY  . .
# Expose the port your app runs on (e.g., 3000)
EXPOSE 3000
# Command to start the server
CMD ["node", "server.js"]