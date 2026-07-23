# ---------- Stage: base ----------
FROM node:22-alpine AS base
WORKDIR /app
COPY package*.json ./
RUN npm install

# ---------- Stage: development ----------
FROM base AS development
WORKDIR /app
COPY . .
EXPOSE 5173
CMD ["npm", "run", "dev", "--", "--host"]

# ---------- Stage: build ----------
FROM base AS build
WORKDIR /app
COPY . .
RUN npm run build

