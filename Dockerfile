# BUILD STAGE
FROM node:26 AS builder

ENV NODE_OPTIONS=--openssl-legacy-provider

WORKDIR /app

RUN npm install -g yarn@1

COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile

COPY . .
RUN yarn build

# RUNTIME STAGE
FROM node:26-alpine

WORKDIR /app

RUN npm install -g serve@14

COPY --from=builder /app/dist ./dist

EXPOSE 8080

CMD ["serve", "-s", "dist", "-l", "8080"]
