# Use an official Node.js runtime as a parent image
FROM node:18-alpine

# Set the working directory in the container
WORKDIR /usr/src/app

# Copy the server.js file into the container at /usr/src/app
COPY server.js .

# Make port 1876 available to the world outside this container
EXPOSE 1876

# Define environment variable for the port if not already set by Docker run command
ENV PORT=1876

# Run server.js when the container launches
CMD ["node", "server.js"] 