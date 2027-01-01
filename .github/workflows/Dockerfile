FROM docker.io/library/nginx:mainline-alpine-slim

COPY docs/.vitepress/dist /usr/share/nginx/html
CMD ["nginx", "-g", "daemon off;"]
EXPOSE 80
