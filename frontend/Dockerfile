FROM node:20-alpine
WORKDIR /app

# Install dependencies first, so this layer is cached until package-lock.json changes
COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# NEXT_PUBLIC_ values are written into the browser code during the build
ARG NEXT_PUBLIC_API_URL=http://localhost:8080/api
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL
RUN npm run build

EXPOSE 3000
CMD ["npm", "start"]
