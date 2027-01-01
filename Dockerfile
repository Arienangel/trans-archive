FROM docker.io/library/node:26-alpine AS builder

WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

COPY . /app
RUN npm run docs:build

FROM docker.io/library/nginx:mainline-alpine-slim

COPY --from=builder /app/docs/.vitepress/dist /usr/share/nginx/html
CMD ["nginx", "-g", "daemon off;"]
EXPOSE 80
