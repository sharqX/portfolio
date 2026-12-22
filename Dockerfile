# BUILD STAGE
FROM node:26 AS builder

ENV NODE_OPTIONS=--openssl-legacy-provider

WORKDIR /app

RUN npm install -g yarn@1

COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile

# Release version shown in the site footer (set by the CI/CD pipeline).
ARG APP_VERSION=dev
ENV GRIDSOME_APP_VERSION=$APP_VERSION

COPY . .
RUN yarn build

# RUNTIME STAGE
FROM node:26-alpine

WORKDIR /app

RUN npm install -g serve@14

COPY --from=builder /app/dist ./dist

EXPOSE 8080

CMD ["serve", "-s", "dist", "-l", "8080"]
